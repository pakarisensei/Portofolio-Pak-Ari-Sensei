import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import {
  doc,
  Firestore,
  getDocFromServer,
  getFirestore,
  initializeFirestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { FullBackupPayload, normalizeRtdbUrl } from './cmsLogic';

const app = initializeApp(firebaseConfig);

function createFirestoreClient(): Firestore {
  try {
    return initializeFirestore(
      app,
      { experimentalAutoDetectLongPolling: true },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreClient();
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const ADMIN_EMAIL = 'ariansyahimran@gmail.com';

export function isVerifiedAdminUser(user: User | null | undefined): boolean {
  if (!user) return false;
  return (
    user.email?.toLowerCase() === ADMIN_EMAIL && user.emailVerified === true
  );
}

async function testConnection(attempt = 1): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    const message = error instanceof Error ? error.message.toLowerCase() : '';
    const isOfflineLike =
      message.includes('the client is offline') ||
      message.includes('unavailable') ||
      message.includes('could not reach cloud firestore');

    if (isOfflineLike && attempt < 2) {
      window.setTimeout(() => {
        void testConnection(attempt + 1);
      }, 2000);
      return;
    }

    if (isOfflineLike) {
      console.warn(
        'Cloud Firestore sedang tidak terjangkau sementara; aplikasi tetap berjalan menggunakan cache lokal sampai koneksi pulih.'
      );
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// =========================================================
// FIREBASE REALTIME DATABASE (RTDB) REST BACKUP & RECOVERY
// =========================================================

export interface RtdbSnapshotMeta {
  id: string;
  exportedAt: string;
  source: string;
  articlesCount: number;
  portfolioCount: number;
  vaultCount: number;
  sizeBytes: number;
}

function buildRtdbPermissionHint(status: number, rawMessage?: string): string {
  if (status === 401 || status === 403) {
    return `Akses Firebase RTDB ditolak (HTTP ${status}). Buka Firebase Console > Realtime Database > Rules dan izinkan akses path "ari_sensei_backup", atau gunakan Export/Import JSON lokal.`;
  }
  return rawMessage || `Gagal terhubung ke Firebase RTDB (HTTP ${status}).`;
}

export async function pushBackupToRtdb(
  rtdbUrl: string,
  payload: FullBackupPayload
): Promise<{
  ok: boolean;
  snapshotId: string;
  savedAt: string;
  error?: string;
  status?: number;
}> {
  const base = normalizeRtdbUrl(rtdbUrl);
  if (!base) {
    return {
      ok: false,
      snapshotId: '',
      savedAt: '',
      error: 'URL Firebase Realtime Database belum diisi.',
    };
  }

  const savedAt = payload.exportedAt || new Date().toISOString();
  const snapshotId = `snap_${savedAt.replace(/[:.]/g, '-')}`;
  const jsonBody = JSON.stringify(payload);
  const meta: RtdbSnapshotMeta = {
    id: snapshotId,
    exportedAt: savedAt,
    source: payload.source || 'ari-sensei-cms',
    articlesCount: payload.articles.length,
    portfolioCount: payload.portfolio.length,
    vaultCount: payload.vaultItems.length,
    sizeBytes: jsonBody.length,
  };

  try {
    const [latestRes, snapRes, indexRes] = await Promise.all([
      fetch(`${base}/ari_sensei_backup/latest.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: jsonBody,
      }),
      fetch(`${base}/ari_sensei_backup/snapshots/${snapshotId}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: jsonBody,
      }),
      fetch(`${base}/ari_sensei_backup/snapshot_index/${snapshotId}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(meta),
      }),
    ]);

    if (!latestRes.ok) {
      const errText = await latestRes.text().catch(() => '');
      return {
        ok: false,
        snapshotId,
        savedAt,
        status: latestRes.status,
        error: buildRtdbPermissionHint(latestRes.status, errText),
      };
    }

    if (!snapRes.ok || !indexRes.ok) {
      const status = !snapRes.ok ? snapRes.status : indexRes.status;
      return {
        ok: true,
        snapshotId,
        savedAt,
        status,
        error: `Latest backup tersimpan, namun snapshot riwayat mengembalikan HTTP ${status}.`,
      };
    }

    return { ok: true, snapshotId, savedAt };
  } catch (err) {
    return {
      ok: false,
      snapshotId,
      savedAt,
      error:
        err instanceof Error
          ? `Gagal menghubungi Firebase RTDB: ${err.message}`
          : 'Gagal menghubungi Firebase RTDB.',
    };
  }
}

export async function fetchLatestBackupFromRtdb(
  rtdbUrl: string
): Promise<{ ok: boolean; data?: unknown; error?: string; status?: number }> {
  const base = normalizeRtdbUrl(rtdbUrl);
  if (!base) {
    return { ok: false, error: 'URL Firebase Realtime Database belum diisi.' };
  }
  try {
    const res = await fetch(`${base}/ari_sensei_backup/latest.json`);
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        error: buildRtdbPermissionHint(res.status),
      };
    }
    const data = await res.json();
    if (!data) {
      return {
        ok: false,
        error: 'Belum ada data backup tersimpan di Firebase RTDB ini.',
      };
    }
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Gagal mengambil backup RTDB: ${err.message}`
          : 'Gagal mengambil backup RTDB.',
    };
  }
}

export async function listRtdbSnapshots(
  rtdbUrl: string
): Promise<{
  ok: boolean;
  snapshots: RtdbSnapshotMeta[];
  error?: string;
  status?: number;
}> {
  const base = normalizeRtdbUrl(rtdbUrl);
  if (!base) {
    return {
      ok: false,
      snapshots: [],
      error: 'URL Firebase Realtime Database belum diisi.',
    };
  }
  try {
    const res = await fetch(`${base}/ari_sensei_backup/snapshot_index.json`);
    if (!res.ok) {
      return {
        ok: false,
        snapshots: [],
        status: res.status,
        error: buildRtdbPermissionHint(res.status),
      };
    }
    const raw = (await res.json()) as Record<string, RtdbSnapshotMeta> | null;
    if (!raw || typeof raw !== 'object') {
      return { ok: true, snapshots: [] };
    }
    const list = Object.values(raw)
      .filter((item) => item && typeof item === 'object' && item.id)
      .sort((a, b) => (b.exportedAt || '').localeCompare(a.exportedAt || ''));
    return { ok: true, snapshots: list };
  } catch (err) {
    return {
      ok: false,
      snapshots: [],
      error:
        err instanceof Error
          ? `Gagal memuat daftar snapshot RTDB: ${err.message}`
          : 'Gagal memuat daftar snapshot RTDB.',
    };
  }
}

export async function fetchRtdbSnapshotById(
  rtdbUrl: string,
  snapshotId: string
): Promise<{ ok: boolean; data?: unknown; error?: string }> {
  const base = normalizeRtdbUrl(rtdbUrl);
  if (!base || !snapshotId) {
    return { ok: false, error: 'URL RTDB atau ID snapshot tidak valid.' };
  }
  try {
    const res = await fetch(
      `${base}/ari_sensei_backup/snapshots/${encodeURIComponent(snapshotId)}.json`
    );
    if (!res.ok) {
      return { ok: false, error: buildRtdbPermissionHint(res.status) };
    }
    const data = await res.json();
    if (!data) {
      return { ok: false, error: 'Data snapshot tidak ditemukan di RTDB.' };
    }
    return { ok: true, data };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? `Gagal mengunduh snapshot RTDB: ${err.message}`
          : 'Gagal mengunduh snapshot RTDB.',
    };
  }
}

export async function deleteRtdbSnapshot(
  rtdbUrl: string,
  snapshotId: string
): Promise<{ ok: boolean; error?: string }> {
  const base = normalizeRtdbUrl(rtdbUrl);
  if (!base || !snapshotId) {
    return { ok: false, error: 'URL RTDB atau ID snapshot tidak valid.' };
  }
  try {
    const [r1, r2] = await Promise.all([
      fetch(
        `${base}/ari_sensei_backup/snapshots/${encodeURIComponent(snapshotId)}.json`,
        { method: 'DELETE' }
      ),
      fetch(
        `${base}/ari_sensei_backup/snapshot_index/${encodeURIComponent(snapshotId)}.json`,
        { method: 'DELETE' }
      ),
    ]);
    if (!r1.ok || !r2.ok) {
      return { ok: false, error: buildRtdbPermissionHint(!r1.ok ? r1.status : r2.status) };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error ? err.message : 'Gagal menghapus snapshot RTDB.',
    };
  }
}
