export type PageName =
  | 'home'
  | 'about'
  | 'writer'
  | 'design'
  | 'learning'
  | 'products'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

export interface PhotoConfig {
  hero: string;
  avatar: string;
  writerCard: string;
  gallery1: string;
  gallery2: string;
  aboutPhoto: string;
}

export interface HeroTransform {
  scale: number;
  offsetY: number;
  offsetX: number;
  locked?: boolean;
}

export const HERO_TRANSFORM_BOUNDS = {
  MIN_SCALE: 70,
  MAX_SCALE: 250,
  MIN_OFFSET_Y: -280,
  MAX_OFFSET_Y: 180,
  MIN_OFFSET_X: -180,
  MAX_OFFSET_X: 180,
} as const;

export function clampHeroTransform(
  scale?: number,
  offsetY?: number,
  offsetX?: number,
  locked?: boolean
): HeroTransform {
  const numScale = Number.isFinite(Number(scale)) ? Number(scale) : 100;
  const numOffsetY = Number.isFinite(Number(offsetY)) ? Number(offsetY) : 0;
  const numOffsetX = Number.isFinite(Number(offsetX)) ? Number(offsetX) : 0;
  return {
    scale: Math.min(
      HERO_TRANSFORM_BOUNDS.MAX_SCALE,
      Math.max(HERO_TRANSFORM_BOUNDS.MIN_SCALE, Math.round(numScale))
    ),
    offsetY: Math.min(
      HERO_TRANSFORM_BOUNDS.MAX_OFFSET_Y,
      Math.max(HERO_TRANSFORM_BOUNDS.MIN_OFFSET_Y, Math.round(numOffsetY))
    ),
    offsetX: Math.min(
      HERO_TRANSFORM_BOUNDS.MAX_OFFSET_X,
      Math.max(HERO_TRANSFORM_BOUNDS.MIN_OFFSET_X, Math.round(numOffsetX))
    ),
    locked: Boolean(locked),
  };
}

export const HERO_STAGE_REFERENCE = {
  WIDTH: 275,
  HEIGHT: 862,
  TOP_INSET: 5,
  PILL_BOTTOM_OFFSET: 63,
} as const;

export interface HeroStageMetrics {
  centerX: number;
  topCardTop: number;
  colWidth: number;
  pillBottom?: number;
}

export interface HeroStageLayout {
  left: number;
  top: number;
  stageWidth: number;
  stageHeight: number;
  stageScale: number;
  imgTransform: string;
}

/**
 * Scales the entire hero portrait stage (including admin-configured scale, offsetX, offsetY)
 * proportionally around the reserved middle column so the head/shoulders keep identical framing
 * across Laptop, Tablet, and Mobile without forcing the user to re-adjust in Admin CMS.
 */
export function computeHeroStageLayout(
  metrics: HeroStageMetrics,
  rawTransform: Partial<HeroTransform>
): HeroStageLayout {
  const safe = clampHeroTransform(
    rawTransform.scale,
    rawTransform.offsetY,
    rawTransform.offsetX
  );
  const safeColWidth =
    Number.isFinite(metrics.colWidth) && metrics.colWidth > 0
      ? metrics.colWidth
      : HERO_STAGE_REFERENCE.WIDTH;
  const ratio = Math.max(0.28, Math.min(1.15, safeColWidth / HERO_STAGE_REFERENCE.WIDTH));
  const pillAnchor =
    Number.isFinite(metrics.pillBottom)
      ? Number(metrics.pillBottom)
      : metrics.topCardTop + HERO_STAGE_REFERENCE.PILL_BOTTOM_OFFSET * ratio;
  const top = Math.round(
    pillAnchor - (HERO_STAGE_REFERENCE.PILL_BOTTOM_OFFSET + HERO_STAGE_REFERENCE.TOP_INSET) * ratio
  );
  return {
    left: Math.round(metrics.centerX),
    top,
    stageWidth: HERO_STAGE_REFERENCE.WIDTH,
    stageHeight: HERO_STAGE_REFERENCE.HEIGHT,
    stageScale: Number(ratio.toFixed(4)),
    imgTransform: `translate(${safe.offsetX}px, ${safe.offsetY}px) scale(${safe.scale / 100})`,
  };
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  youtube: string;
  tiktok: string;
  lynkid: string;
  whatsapp: string;
  email: string;
}

export interface MenuItemConfig {
  id: string;
  label: string;
  type: 'page' | 'link';
  page?: PageName | 'contact';
  url?: string;
  openInNewTab: boolean;
  enabled: boolean;
}

export interface AdSenseConfig {
  enabled: boolean;
  publisherId: string;
  autoAds: boolean;
  headerSlotId: string;
  inArticleSlotId: string;
  footerSlotId: string;
  showPlaceholderWhenEmpty: boolean;
}

export interface RtdbConfig {
  databaseUrl: string;
  autoSync: boolean;
  lastBackupAt: string;
}

export type VaultItemKind = 'document' | 'photo' | 'note' | 'other';

export interface VaultItem {
  id: string;
  title: string;
  kind: VaultItemKind;
  category: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface FullBackupPayload {
  version: number;
  source: string;
  exportedAt: string;
  siteSettings: SiteSettings;
  articles: ContentItem[];
  portfolio: ContentItem[];
  vaultItems: VaultItem[];
}

export interface SiteSettings {
  fullName: string;
  degreeName: string;
  brandAlias: string;
  handle: string;
  subtitle: string;
  roleLine: string;
  bioShort: string;
  introBio: string;
  aboutBio: string;
  tagline: string;
  heroTransform: HeroTransform;
  photos: PhotoConfig;
  socials: SocialLinks;
  menuItems: MenuItemConfig[];
  adsense: AdSenseConfig;
  rtdbConfig?: RtdbConfig;
  digitalWorks?: DigitalWorkItem[];
}

export interface ContentItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
  body: string;
  published: boolean;
}

export interface SocialDisplayItem {
  key: keyof SocialLinks;
  label: string;
  desc: string;
  icon: string;
  badge: string;
  color: string;
  href: string;
  isMail: boolean;
}

export type DigitalWorkCategory =
  | 'game_pjok'
  | 'manajemen_pjok'
  | 'produk_lainnya'
  | 'ruang_murid'
  | 'karya_desain'
  | 'perangkat_ajar';

export interface DigitalWorkItem {
  id: string;
  categoryKey: DigitalWorkCategory;
  categoryLabel: string;
  title: string;
  badge: string;
  description: string;
  url: string;
  ctaLabel: string;
  accent: 'sky' | 'emerald' | 'indigo' | 'amber' | 'rose';
}

export const DIGITAL_WORKS_CATALOG: DigitalWorkItem[] = [
  {
    id: 'work-game-kebugaran-xi',
    categoryKey: 'game_pjok',
    categoryLabel: 'Game Edukasi PJOK',
    title: 'Kebugaran Jasmani Terkait Keterampilan Kelas XI',
    badge: 'GAME EDUKASI PJOK',
    description:
      'Gim edukasi interaktif materi Kebugaran Jasmani terkait keterampilan (kecepatan, kelincahan, keseimbangan, koordinasi) untuk siswa Kelas XI.',
    url: 'https://gim-edukasi-pjok-kebugaran.vercel.app/',
    ctaLabel: 'Mainkan Game ↗',
    accent: 'sky',
  },
  {
    id: 'work-game-ular-tangga-3d',
    categoryKey: 'game_pjok',
    categoryLabel: 'Game Edukasi PJOK',
    title: 'Ular Tangga PJOK 3D',
    badge: 'GAME 3D INTERAKTIF',
    description:
      'Permainan papan Ular Tangga 3D bertema Pendidikan Jasmani, Olahraga, dan Kesehatan untuk belajar sambil bermain di kelas maupun mandiri.',
    url: 'https://game-ular-tangga-pjok-3d-arisensei.vercel.app/',
    ctaLabel: 'Mainkan 3D ↗',
    accent: 'indigo',
  },
  {
    id: 'work-manajemen-guru-pjok',
    categoryKey: 'manajemen_pjok',
    categoryLabel: 'Manajemen Guru PJOK',
    title: 'Manajemen Guru PJOK',
    badge: 'PLATFORM GURU PJOK',
    description:
      'Aplikasi web terpadu untuk manajemen administrasi, perangkat ajar, asesmen, dan pengelolaan kelas guru PJOK secara praktis.',
    url: 'https://manajemen-guru-pjok.arisensei.workers.dev/',
    ctaLabel: 'Buka Aplikasi ↗',
    accent: 'emerald',
  },
  {
    id: 'work-prompt-ai-edukasi',
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Karya Generator Prompt AI',
    title: 'Generator Prompt AI Edukasi',
    badge: 'GENERATOR PROMPT AI',
    description:
      'Alat bantu menyusun prompt AI terstruktur khusus pendidik untuk menghasilkan modul ajar, soal HOTS, dan media pembelajaran lebih cepat.',
    url: 'https://sites.google.com/guru.smk.belajar.id/prompt-generator-edukasi-ari',
    ctaLabel: 'Buka Generator Prompt AI ↗',
    accent: 'amber',
  },
  {
    id: 'work-cms-lembaga',
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: 'CMS Lembaga (Todilaling Digital Hub)',
    badge: 'WEB & CMS LEMBAGA',
    description:
      'Sistem portal web dan manajemen konten digital untuk lembaga pendidikan serta pengelolaan informasi organisasi secara modern.',
    url: 'https://todilaling-digital-hub.vercel.app/',
    ctaLabel: 'Kunjungi Portal ↗',
    accent: 'sky',
  },
  {
    id: 'work-portal-pgri-pulau-sembilan',
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: 'Portal PGRI Pulau Sembilan',
    badge: 'PORTAL ORGANISASI',
    description:
      'Portal informasi dan layanan digital resmi untuk PGRI Cabang Pulau Sembilan yang memudahkan publikasi kegiatan serta komunikasi anggota.',
    url: 'https://pgri-cabang-pulau-sembilan.vercel.app/',
    ctaLabel: 'Kunjungi Portal ↗',
    accent: 'indigo',
  },
  {
    id: 'work-ruang-murid-kebugaran',
    categoryKey: 'ruang_murid',
    categoryLabel: 'Karya Terbit di Ruang Murid',
    title: 'Petualangan Kebugaran Jasmani (Ruang Murid Kemendikdasmen)',
    badge: 'KEMENDIKDASMEN · RUANG MURID',
    description:
      'Karya materi pembelajaran resmi yang terbit di platform Ruang Murid Kemendikdasmen untuk membimbing siswa memahami kebugaran jasmani secara menyenangkan.',
    url: 'https://murid.kemendikdasmen.go.id/sumber-belajar/sub-unit/f2d42a94-cbd0-49dd-a4e8-594f5d781e55/materi/petualangan-kebugaran-jasmani-c55e805c-e9fa-48c9-bc9b-10df6b9e2efa',
    ctaLabel: 'Buka di Ruang Murid ↗',
    accent: 'rose',
  },
  {
    id: 'work-design-pemanasan-fase-a',
    categoryKey: 'karya_desain',
    categoryLabel: 'Karya Desain & Visual PJOK',
    title: 'GAME PEMANASAN PJOK SD FASE A KELAS 1-2',
    badge: 'KARYA DESAIN · LYNK.ID',
    description:
      'Desain media & permainan pemanasan PJOK khusus peserta didik SD Fase A (Kelas 1–2) untuk mengawali pembelajaran gerak dengan seru, terstruktur, dan menarik.',
    url: 'https://lynk.id/arisensei/xg8ypq9y8ze6',
    ctaLabel: 'Buka Karya Desain ↗',
    accent: 'amber',
  },
  {
    id: 'work-bundel-pjok-sd',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Generator Modul Ajar PJOK',
    title: 'Generator Modul Ajar SD',
    badge: 'SD · LYNK.ID',
    description:
      'Generator Modul Ajar khusus jenjang Sekolah Dasar (SD) untuk menyusun perangkat ajar PJOK lengkap secara cepat dan terstruktur.',
    url: 'https://lynk.id/arisensei/9rv9rxme12p1',
    ctaLabel: 'Generator Modul Ajar SD ↗',
    accent: 'sky',
  },
  {
    id: 'work-bundel-pjok-smp',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Generator Modul Ajar PJOK',
    title: 'Generator Modul Ajar SMP',
    badge: 'SMP · LYNK.ID',
    description:
      'Generator Modul Ajar khusus jenjang Sekolah Menengah Pertama (SMP) untuk menyiapkan perangkat ajar PJOK yang rapi dan siap pakai.',
    url: 'https://lynk.id/arisensei/er75r658j816',
    ctaLabel: 'Generator Modul Ajar SMP ↗',
    accent: 'emerald',
  },
  {
    id: 'work-bundel-pjok-sma',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Generator Modul Ajar PJOK',
    title: 'Generator Modul Ajar SMA',
    badge: 'SMA · LYNK.ID',
    description:
      'Generator Modul Ajar khusus jenjang Sekolah Menengah Atas (SMA) untuk mempermudah penyusunan modul ajar dan asesmen PJOK.',
    url: 'https://lynk.id/arisensei/d4nr49g9e9m0',
    ctaLabel: 'Generator Modul Ajar SMA ↗',
    accent: 'indigo',
  },
  {
    id: 'work-modul-ajar-pjok-netlify',
    categoryKey: 'manajemen_pjok',
    categoryLabel: 'Modul & Perangkat Ajar PJOK',
    title: 'Modul Ajar PJOK (Web App)',
    badge: 'APLIKASI MODUL AJAR',
    description:
      'Aplikasi web praktis untuk menyusun, meninjau, dan mengelola modul ajar PJOK secara cepat sesuai kebutuhan pembelajaran modern.',
    url: 'https://modulajarpjok.netlify.app/',
    ctaLabel: 'Buka Modul Ajar PJOK ↗',
    accent: 'emerald',
  },
  {
    id: 'work-asisten-pjok-sd',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Asisten Perangkat Ajar Guru PJOK',
    title: 'Asisten Perangkat Ajar Guru PJOK — SD/MI',
    badge: 'SD/MI · LYNK.ID',
    description:
      'Asisten perangkat ajar digital khusus guru PJOK jenjang SD/MI untuk menyusun administrasi, modul ajar, dan asesmen lebih cepat & terstruktur.',
    url: 'https://lynk.id/arisensei/mkxo0ellq4e7',
    ctaLabel: '🟢 SD/MI — Buka Produk ↗',
    accent: 'emerald',
  },
  {
    id: 'work-asisten-pjok-smp',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Asisten Perangkat Ajar Guru PJOK',
    title: 'Asisten Perangkat Ajar Guru PJOK — SMP/MTs',
    badge: 'SMP/MTs · LYNK.ID',
    description:
      'Asisten perangkat ajar digital khusus guru PJOK jenjang SMP/MTs yang praktis, rapi, dan siap pakai untuk mendukung pembelajaran.',
    url: 'https://lynk.id/arisensei/zex913z77jl6',
    ctaLabel: '🔵 SMP/MTs — Buka Produk ↗',
    accent: 'sky',
  },
  {
    id: 'work-asisten-pjok-sma',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Asisten Perangkat Ajar Guru PJOK',
    title: 'Asisten Perangkat Ajar Guru PJOK — SMA/SMK/MA',
    badge: 'SMA/SMK/MA · LYNK.ID',
    description:
      'Asisten perangkat ajar digital khusus guru PJOK jenjang SMA/SMK/MA untuk membantu penyusunan modul ajar dan asesmen autentik.',
    url: 'https://lynk.id/arisensei/3ge073qk1qxz',
    ctaLabel: '🟣 SMA/SMK/MA — Buka Produk ↗',
    accent: 'indigo',
  },
  {
    id: 'work-asisten-pjok-bundle',
    categoryKey: 'perangkat_ajar',
    categoryLabel: 'Asisten Perangkat Ajar Guru PJOK',
    title: 'Asisten Perangkat Ajar Guru PJOK — Bundling Lengkap',
    badge: 'BUNDLING LENGKAP · LYNK.ID',
    description:
      'Paket bundling lengkap Asisten Perangkat Ajar Guru PJOK seluruh jenjang (SD/MI, SMP/MTs, dan SMA/SMK/MA) dalam satu akses hemat.',
    url: 'https://lynk.id/arisensei/myx2qmlm0602',
    ctaLabel: '🏆 Bundling Lengkap ↗',
    accent: 'amber',
  },
];

export const NEW_PJOK_CATALOG_IDS: ReadonlyArray<string> = [
  'work-modul-ajar-pjok-netlify',
  'work-asisten-pjok-sd',
  'work-asisten-pjok-smp',
  'work-asisten-pjok-sma',
  'work-asisten-pjok-bundle',
];

export const MAX_DIGITAL_WORKS = 60;

export const DIGITAL_WORK_CATEGORIES: Array<{
  key: DigitalWorkCategory;
  label: string;
  defaultBadge: string;
  defaultCta: string;
  defaultAccent: DigitalWorkItem['accent'];
}> = [
  {
    key: 'game_pjok',
    label: 'Game Edukasi PJOK',
    defaultBadge: 'GAME EDUKASI PJOK',
    defaultCta: 'Mainkan Game ↗',
    defaultAccent: 'sky',
  },
  {
    key: 'manajemen_pjok',
    label: 'Manajemen Guru PJOK',
    defaultBadge: 'PLATFORM GURU PJOK',
    defaultCta: 'Buka Aplikasi ↗',
    defaultAccent: 'emerald',
  },
  {
    key: 'produk_lainnya',
    label: 'Produk Lainnya / Generator AI',
    defaultBadge: 'PRODUK DIGITAL',
    defaultCta: 'Kunjungi Karya ↗',
    defaultAccent: 'indigo',
  },
  {
    key: 'ruang_murid',
    label: 'Karya Terbit di Ruang Murid',
    defaultBadge: 'KEMENDIKDASMEN · RUANG MURID',
    defaultCta: 'Buka di Ruang Murid ↗',
    defaultAccent: 'rose',
  },
  {
    key: 'karya_desain',
    label: 'Karya Desain & Visual PJOK',
    defaultBadge: 'KARYA DESAIN · LYNK.ID',
    defaultCta: 'Buka Karya Desain ↗',
    defaultAccent: 'amber',
  },
  {
    key: 'perangkat_ajar',
    label: 'Generator Modul Ajar PJOK',
    defaultBadge: 'JENJANG · LYNK.ID',
    defaultCta: 'Buka Generator ↗',
    defaultAccent: 'sky',
  },
];

const VALID_DIGITAL_WORK_CATEGORIES: ReadonlySet<string> = new Set(
  DIGITAL_WORK_CATEGORIES.map((c) => c.key)
);

const VALID_DIGITAL_WORK_ACCENTS: ReadonlySet<string> = new Set([
  'sky',
  'emerald',
  'indigo',
  'amber',
  'rose',
]);

export function getDigitalWorks(items?: DigitalWorkItem[]): DigitalWorkItem[] {
  if (Array.isArray(items)) {
    return items.slice(0, MAX_DIGITAL_WORKS).map((w) => ({
      ...w,
      categoryKey: VALID_DIGITAL_WORK_CATEGORIES.has(w.categoryKey)
        ? w.categoryKey
        : 'produk_lainnya',
      accent: VALID_DIGITAL_WORK_ACCENTS.has(w.accent) ? w.accent : 'sky',
    }));
  }
  return DIGITAL_WORKS_CATALOG.map((w) => ({ ...w }));
}

export function mergeMissingCatalogWorks(
  existing: DigitalWorkItem[],
  requiredIds: ReadonlyArray<string> = NEW_PJOK_CATALOG_IDS
): { items: DigitalWorkItem[]; addedCount: number } {
  const safeExisting = getDigitalWorks(existing);
  const existingIds = new Set(safeExisting.map((w) => w.id));
  const existingUrls = new Set(
    safeExisting.map((w) => normalizeLink(w.url || '').replace(/\/+$/, '').toLowerCase())
  );
  const toAdd: DigitalWorkItem[] = [];
  for (const id of requiredIds) {
    const catalogItem = DIGITAL_WORKS_CATALOG.find((w) => w.id === id);
    if (!catalogItem) continue;
    const normUrl = normalizeLink(catalogItem.url).replace(/\/+$/, '').toLowerCase();
    if (!existingIds.has(catalogItem.id) && !existingUrls.has(normUrl)) {
      toAdd.push({ ...catalogItem });
      existingIds.add(catalogItem.id);
      existingUrls.add(normUrl);
    }
  }
  if (toAdd.length === 0) {
    return { items: safeExisting, addedCount: 0 };
  }
  return {
    items: [...safeExisting, ...toAdd].slice(0, MAX_DIGITAL_WORKS),
    addedCount: toAdd.length,
  };
}

export function upsertDigitalWorkItem(
  items: DigitalWorkItem[],
  payload: Omit<DigitalWorkItem, 'id'>,
  editId?: string
): DigitalWorkItem[] {
  const safeUrl = normalizeLink(payload.url || '');
  const cleanTitle = (payload.title || '').trim().slice(0, 160);
  if (!cleanTitle || !safeUrl || (!safeUrl.startsWith('https://') && !safeUrl.startsWith('http://'))) {
    return items;
  }

  const categoryKey: DigitalWorkCategory = VALID_DIGITAL_WORK_CATEGORIES.has(
    payload.categoryKey
  )
    ? payload.categoryKey
    : 'produk_lainnya';
  const catMeta =
    DIGITAL_WORK_CATEGORIES.find((c) => c.key === categoryKey) ||
    DIGITAL_WORK_CATEGORIES[2];
  const accent: DigitalWorkItem['accent'] = VALID_DIGITAL_WORK_ACCENTS.has(
    payload.accent
  )
    ? payload.accent
    : catMeta.defaultAccent;

  const cleanItem: Omit<DigitalWorkItem, 'id'> = {
    categoryKey,
    categoryLabel: (payload.categoryLabel || catMeta.label).trim().slice(0, 80),
    title: cleanTitle,
    badge: (payload.badge || catMeta.defaultBadge).trim().toUpperCase().slice(0, 60),
    description: (payload.description || '').trim().slice(0, 600),
    url: safeUrl.slice(0, 500),
    ctaLabel: (payload.ctaLabel || catMeta.defaultCta).trim().slice(0, 60),
    accent,
  };

  if (editId) {
    const idx = items.findIndex((x) => x.id === editId);
    if (idx > -1) {
      const copy = [...items];
      copy[idx] = { id: editId, ...cleanItem };
      return copy;
    }
  }

  if (items.length >= MAX_DIGITAL_WORKS) {
    return items;
  }

  const newId = `work-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  return [...items, { id: newId, ...cleanItem }];
}

export function removeDigitalWorkItem(
  items: DigitalWorkItem[],
  id: string
): DigitalWorkItem[] {
  return items.filter((x) => x.id !== id);
}

export function moveDigitalWorkItem(
  items: DigitalWorkItem[],
  id: string,
  direction: 'up' | 'down'
): DigitalWorkItem[] {
  const idx = items.findIndex((x) => x.id === id);
  if (idx === -1) return items;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= items.length) return items;
  const copy = [...items];
  const temp = copy[idx];
  copy[idx] = copy[targetIdx];
  copy[targetIdx] = temp;
  return copy;
}

export function buildSvgThumb(
  badge: string,
  title: string,
  subtitle: string,
  accentHex = '#38bdf8',
  secondaryHex = '#6366f1'
): string {
  const safeBadge = badge.replace(/[<>&"]/g, '');
  const safeTitle = title.replace(/[<>&"]/g, '');
  const safeSub = subtitle.replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460" width="800" height="460">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#071320"/>
        <stop offset="52%" stop-color="#0c2135"/>
        <stop offset="100%" stop-color="#050c14"/>
      </linearGradient>
      <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="${accentHex}"/>
        <stop offset="100%" stop-color="${secondaryHex}"/>
      </linearGradient>
      <radialGradient id="glow" cx="82%" cy="22%" r="48%">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="460" fill="url(#bg)"/>
    <rect width="800" height="460" fill="url(#glow)"/>
    <g stroke="rgba(148,197,230,0.08)" stroke-width="1">
      <line x1="0" y1="92" x2="800" y2="92"/>
      <line x1="0" y1="184" x2="800" y2="184"/>
      <line x1="0" y1="276" x2="800" y2="276"/>
      <line x1="0" y1="368" x2="800" y2="368"/>
      <line x1="160" y1="0" x2="160" y2="460"/>
      <line x1="320" y1="0" x2="320" y2="460"/>
      <line x1="480" y1="0" x2="480" y2="460"/>
      <line x1="640" y1="0" x2="640" y2="460"/>
    </g>
    <rect x="48" y="42" width="704" height="376" rx="28" fill="rgba(11,26,40,0.72)" stroke="rgba(148,197,230,0.25)" stroke-width="2"/>
    <rect x="84" y="82" width="220" height="36" rx="18" fill="url(#accent)" fill-opacity="0.22" stroke="${accentHex}" stroke-width="1.5"/>
    <text x="194" y="105" text-anchor="middle" fill="#e0f2fe" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="13" font-weight="800" letter-spacing="2.5">${safeBadge}</text>
    <text x="84" y="195" fill="#ffffff" font-family="Space Grotesk, Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800">${safeTitle}</text>
    <text x="84" y="242" fill="#93c5fd" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="21" font-weight="600">${safeSub}</text>
    <rect x="84" y="290" width="160" height="6" rx="3" fill="url(#accent)"/>
    <text x="84" y="368" fill="#94a3b8" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="14" font-weight="700" letter-spacing="3">PAK ARI SENSEI · DIGITAL ECOSYSTEM</text>
    <circle cx="670" cy="340" r="44" fill="url(#accent)" fill-opacity="0.18" stroke="${accentHex}" stroke-width="2"/>
    <text x="670" y="348" text-anchor="middle" fill="#38bdf8" font-family="Space Grotesk, sans-serif" font-size="24" font-weight="800">AS</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DEFAULT_FALLBACK_THUMB = buildSvgThumb(
  'ARI SENSEI ECOSYSTEM',
  'Edukasi, Desain & Inovasi Digital',
  'Portal Literasi & Portofolio Guru Modern',
  '#38bdf8',
  '#0ea5e9'
);

export const PHOTO_CONFIG: PhotoConfig = {
  hero: '',
  avatar: '',
  writerCard: '',
  gallery1: '',
  gallery2: '',
  aboutPhoto: '',
};

export const DEFAULT_ADSENSE_CONFIG: AdSenseConfig = {
  enabled: true,
  publisherId: 'ca-pub-6421344123080000',
  autoAds: true,
  headerSlotId: '8829104411',
  inArticleSlotId: '8829104422',
  footerSlotId: '8829104433',
  showPlaceholderWhenEmpty: true,
};

export const DEFAULT_RTDB_CONFIG: RtdbConfig = {
  databaseUrl: 'https://portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app',
  autoSync: false,
  lastBackupAt: '',
};

export const DEFAULT_VAULT_ITEMS: VaultItem[] = [
  {
    id: 'vault-starter-1',
    title: 'Catatan Struktur Kurikulum Merdeka & Rubrik PJOK',
    kind: 'note',
    category: 'Dokumen Sekolah',
    fileName: 'panduan-pjok-kurikulum-merdeka.txt',
    mimeType: 'text/plain',
    sizeBytes: 340,
    dataUrl: '',
    notes:
      'Ringkasan struktur ATP, Modul Ajar Deep Learning PJOK, dan format asesmen praktik untuk SD/SMP/SMA. Gunakan tab Brankas Data ini untuk mengunggah dokumen PDF, Word, Excel, maupun foto arsip Anda.',
    createdAt: '2026-01-15T08:00:00.000Z',
    updatedAt: '2026-01-15T08:00:00.000Z',
  },
];

export const DEFAULT_MENU_ITEMS: MenuItemConfig[] = [
  {
    id: 'menu-home',
    label: 'HOME',
    type: 'page',
    page: 'home',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
  {
    id: 'menu-about',
    label: 'ABOUT',
    type: 'page',
    page: 'about',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
  {
    id: 'menu-writer',
    label: 'WRITER',
    type: 'page',
    page: 'writer',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
  {
    id: 'menu-design',
    label: 'DESIGN',
    type: 'page',
    page: 'design',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
  {
    id: 'menu-learning',
    label: 'BELAJAR',
    type: 'page',
    page: 'learning',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
  {
    id: 'menu-products',
    label: 'KARYA',
    type: 'page',
    page: 'products',
    url: '',
    openInNewTab: false,
    enabled: true,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  fullName: 'Pak Ari Sensei',
  degreeName: 'Ariansyah Imran, S.Pd., Gr.',
  brandAlias: 'Pak Ari Sensei',
  handle: '@arhykbs',
  subtitle: 'Personal Digital Ecosystem',
  roleLine: 'S.Pd., Gr. · Pendidik PJOK · Digital Educator · Graphic Designer',
  bioShort:
    'Guru PJOK, Content Creator, Graphic Designer, dan Digital Educator. Ruang untuk berbagi karya, pengetahuan, kreativitas, serta inovasi pendidikan.',
  introBio:
    'Saya Ariansyah Imran, S.Pd., Gr. Seorang pendidik PJOK yang tertarik pada teknologi pendidikan, desain grafis, konten kreatif, dan pengembangan solusi digital untuk guru di Indonesia.',
  aboutBio:
    'Dikenal juga sebagai Ari Sensei, saya adalah seorang pendidik Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK) yang berfokus pada integrasi teknologi pendidikan, desain komunikasi visual, serta pengembangan solusi digital praktis untuk membantu guru dan siswa belajar lebih bermakna.',
  tagline: 'BERBAGI ILMU · BERKARYA · MENGINSPIRASI',
  heroTransform: { scale: 100, offsetY: 0, offsetX: 0, locked: false },
  photos: { ...PHOTO_CONFIG },
  socials: {
    instagram: 'https://instagram.com/arhykbs',
    facebook: 'https://facebook.com/arhykbs',
    youtube: 'https://youtube.com/@arisensei',
    tiktok: 'https://tiktok.com/@arhykbs',
    lynkid: 'https://lynk.id/arisensei',
    whatsapp: 'https://wa.me/6281234567890',
    email: 'mailto:ariansyahimran@gmail.com',
  },
  menuItems: DEFAULT_MENU_ITEMS.map((item) => ({ ...item })),
  adsense: { ...DEFAULT_ADSENSE_CONFIG },
  rtdbConfig: { ...DEFAULT_RTDB_CONFIG },
  digitalWorks: DIGITAL_WORKS_CATALOG.map((w) => ({ ...w })),
};

export const DEFAULT_ARTICLES: ContentItem[] = [
  {
    id: 'demo-a1',
    title: 'Strategi Pembelajaran Mendalam (Deep Learning) di Kelas PJOK Kurikulum Merdeka',
    category: 'Pendidikan PJOK',
    summary:
      'Panduan komprehensif menerapkan pembelajaran aktif, mindful, meaningful, dan joyful di lapangan olahraga beserta rubrik asesmen autentik untuk SD, SMP, dan SMA.',
    imageUrl: buildSvgThumb(
      'PENDIDIKAN PJOK',
      'Deep Learning di Kelas PJOK',
      'Strategi Mindful, Meaningful & Joyful Learning',
      '#38bdf8',
      '#10b981'
    ),
    body: `Pembelajaran Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK) di era modern tidak lagi sekadar berfokus pada penguasaan keterampilan teknis cabang olahraga semata. Melalui pendekatan Pembelajaran Mendalam (Deep Learning) yang terintegrasi dengan Kurikulum Merdeka, guru PJOK berperan membangun kesadaran gerak, kebugaran sepanjang hayat, serta karakter kolaboratif peserta didik.

1. Tiga Pilar Utama Deep Learning dalam PJOK
• Mindful Learning (Berkesadaran): Siswa memahami alasan ilmiah dan manfaat kesehatan di balik setiap gerakan pemanasan, latihan inti, hingga pendinginan.
• Meaningful Learning (Bermakna): Aktivitas fisik dikaitkan langsung dengan kebiasaan hidup sehat sehari-hari, ergonomi tubuh, nutrisi, dan manajemen kebugaran mandiri.
• Joyful Learning (Menggembirakan): Desain permainan yang inklusif sehingga seluruh siswa—baik yang memiliki kemampuan motorik tinggi maupun pemula—merasa aman, tertantang, dan gembira bergerak.

2. Tahapan Implementasi Praktis di Lapangan
a) Asesmen Diagnostik Kebugaran & Minat Gerak
Sebelum memulai unit materi permainan bola besar atau atletik, lakukan pemetaan sederhana menggunakan kuesioner kesiapan fisik dan observasi gerak lokomotor dasar.

b) Modifikasi Permainan (Teaching Games for Understanding / TGfU)
Alih-alih langsung meminta siswa menghafal aturan baku permainan dewasa, gunakan pendekatan TGfU:
• Sajikan permainan modifikasi dengan ukuran lapangan lebih kecil dan bola yang ramah anak.
• Ajukan pertanyaan pemantik saat jeda minum: "Bagaimana cara agar tim kalian bisa membuka ruang kosong lebih cepat?"
• Biarkan siswa menemukan konsep taktis terlebih dahulu sebelum melatih teknik passing atau dribbling spesifik.

3. Integrasi Teknologi & Rubrik Asesmen Digital
Gunakan perangkat tablet atau ponsel untuk merekam gerakan kelompok secara singkat (video feedback), lalu ajak siswa melakukan penilaian sebaya (peer-assessment) menggunakan rubrik 4 kriteria yang transparan.

FAQ (Tanya Jawab Seputar Deep Learning PJOK)
• Apakah Deep Learning memerlukan alat olahraga yang mahal?
Tidak. Inti Deep Learning terletak pada kualitas pertanyaan pemantik, modifikasi aturan permainan, dan refleksi siswa setelah beraktivitas.
• Bagaimana cara menilai siswa yang kurang berbakat olahraga?
Gunakan penilaian berbasis progres individu (growth mindset), partisipasi aktif, sportivitas, dan pemahaman konsep kesehatan.`,
    published: true,
  },
  {
    id: 'demo-a2',
    title: '7 Aplikasi AI Terbaik untuk Guru Menyusun Modul Ajar & Asesmen Kurikulum Merdeka',
    category: 'Teknologi Guru',
    summary:
      'Rekomendasi platform Artificial Intelligence (AI) dan teknik prompting efektif bagi pendidik untuk mempercepat pembuatan ATP, Modul Ajar, LKPD, dan soal HOTS berkualitas.',
    imageUrl: buildSvgThumb(
      'EDUTECH & AI',
      'Aplikasi AI Terbaik untuk Guru',
      'Otomasi Modul Ajar, LKPD & Asesmen HOTS',
      '#818cf8',
      '#38bdf8'
    ),
    body: `Transformasi digital di dunia pendidikan memberikan peluang besar bagi guru untuk memangkas waktu pengerjaan administrasi hingga 70%. Dengan memanfaatkan Artificial Intelligence (AI) secara etis dan terarah, guru dapat mengalokasikan lebih banyak energi untuk mendampingi perkembangan karakter dan kompetensi siswa di kelas.

1. Mengapa Guru Modern Perlu Menguasai Prompt Engineering?
Kualitas output dari AI sangat bergantung pada kejelasan instruksi (prompt) yang diberikan. Guru yang menggunakan kerangka prompt terstruktur akan menghasilkan Modul Ajar yang kontekstual dengan kondisi sekolah, bukan sekadar teks generik.

2. Rumus Prompting "R-K-T-F" untuk Perangkat Ajar
• Role (Peran): "Bertindaklah sebagai Guru PJOK Ahli Kurikulum Merdeka..."
• Konteks: "Saya mengajar siswa kelas VIII SMP dengan fasilitas lapangan multifungsi dan durasi 3x40 menit..."
• Tugas: "Susunlah Modul Ajar materi Permainan Invasi (Bola Basket Modifikasi) lengkap dengan pertanyaan pemantik dan diferensiasi proses..."
• Format: "Sajikan dalam bentuk tabel terstruktur beserta rubrik penilaian formatif."

3. Rekomendasi Workflow Digital Guru Produktif
a) Perencanaan ATP & Pemetaan CP: Gunakan asisten AI berbasis teks untuk memecah Capaian Pembelajaran (CP) menjadi indikator tujuan pembelajaran yang terukur.
b) Desain LKPD & Infografis Visual: Padukan draf materi dengan platform desain visual modern agar lembar kerja siswa tampak profesional dan menarik minat baca.
c) Generator Bank Soal HOTS & Studi Kasus: Buat skenario masalah nyata (real-world problem) yang melatih daya kritis siswa.

4. Etika dan Validasi Pedagogis
Pastikan setiap dokumen yang dihasilkan AI selalu ditinjau ulang (human-in-the-loop). Sesuaikan bahasa, nilai kearifan lokal sekolah, serta keamanan fisik peserta didik sebelum diterapkan di kelas.

FAQ (Tanya Jawab AI untuk Pendidikan)
• Apakah penggunaan AI untuk membuat modul ajar diperbolehkan?
Sangat diperbolehkan selama AI digunakan sebagai asisten penyusun kerangka dan guru tetap melakukan kurasi serta penyesuaian sesuai kebutuhan nyata siswa di kelas.`,
    published: true,
  },
  {
    id: 'demo-a3',
    title: 'Panduan Desain Media Presentasi & Infografis Edukasi yang Memikat Fokus Siswa',
    category: 'Desain Grafis',
    summary:
      'Prinsip hierarki tipografi, psikologi kontras warna, dan tata letak Bento Grid modern agar materi pembelajaran visual mudah dipahami generasi digital.',
    imageUrl: buildSvgThumb(
      'DESAIN GRAFIS',
      'Desain Media Ajar Interaktif',
      'Tipografi, Kontras Warna & Layout Bento',
      '#f59e0b',
      '#ec4899'
    ),
    body: `Generasi siswa saat ini tumbuh di tengah ekosistem visual berkecepatan tinggi. Slide presentasi yang penuh dengan paragraf teks panjang tanpa hierarki visual akan membuat perhatian siswa cepat menurun dalam 5 menit pertama pelajaran.

1. Prinsip "Satu Slide, Satu Pesan Utama"
Hindari memasukkan seluruh isi bab ke dalam satu layar presentasi. Batasi maksimal 35-45 kata per slide dan gunakan poin kunci yang diperkuat dengan ikon atau ilustrasi diagram yang relevan.

2. Hierarki Tipografi yang Jelas dan Nyaman Dibaca
• Judul Utama (Headline): Gunakan font Sans-Serif tegas (seperti Space Grotesk atau Plus Jakarta Sans Bold) dengan ukuran minimal 32pt agar terbaca dari bangku paling belakang.
• Teks Penjelas (Body Copy): Gunakan ukuran 18pt–22pt dengan jarak antarbaris (line-height) 1.5 hingga 1.6.
• Hindari penggunaan lebih dari 2 jenis keluarga font dalam satu dokumen presentasi.

3. Rumus Kontras Warna 60-30-10
• 60% Warna Dominan (Latar Belakang): Gunakan warna gelap elegan (Deep Navy/Slate) untuk layar proyektor di ruang terang, atau putih bersih (Clean Off-White) untuk modul cetak.
• 30% Warna Sekunder (Kartu/Panel Bento): Kelompokkan informasi ke dalam kotak-kotak kartu (Bento Grid) agar mata siswa mudah memindai urutan materi.
• 10% Warna Aksen (Sorotan Penting): Gunakan warna cerah seperti Sky Blue atau Emerald Green khusus untuk kata kunci, rumus penting, atau tombol instruksi.

4. Checklist Sebelum Menampilkan Media di Kelas
• Uji keterbacaan dari jarak 5 meter.
• Pastikan setiap gambar memiliki resolusi tajam dan rasio aspek yang tidak gepeng (gunakan object-fit cover).
• Sisipkan slide kuis interaktif setiap 10 menit untuk menjaga keterlibatan aktif peserta didik.`,
    published: true,
  },
];

export const DEFAULT_PORTFOLIO: ContentItem[] = [
  {
    id: 'demo-p1',
    title: 'Poster & Feed Edukasi PJOK Modern',
    category: 'Graphic Design',
    summary:
      'Seri desain infografis teknik dasar olahraga, anatomi gerak, dan panduan kebugaran jasmani untuk media sosial serta mading sekolah.',
    imageUrl: buildSvgThumb(
      'GRAPHIC DESIGN',
      'Poster & Feed Edukasi PJOK',
      'Infografis Olahraga & Kebugaran Jasmani',
      '#38bdf8',
      '#3b82f6'
    ),
    body: 'Koleksi karya visual edukatif beresolusi tinggi yang dirancang untuk memudahkan siswa memahami biomekanika gerak olahraga, pemanasan dinamis, dan pola hidup sehat.',
    published: true,
  },
  {
    id: 'demo-p2',
    title: 'Asisten Digital Perangkat Ajar PJOK',
    category: 'Web & EduTech',
    summary:
      'Aplikasi web interaktif untuk membantu guru menyusun ATP, modul ajar, serta rubrik penilaian praktik olahraga secara otomatis.',
    imageUrl: buildSvgThumb(
      'WEB & EDUTECH',
      'Asisten Digital Guru PJOK',
      'Generator Modul Ajar & Rubrik Asesmen',
      '#10b981',
      '#06b6d4'
    ),
    body: 'Sistem berbasis web yang ringan diakses lewat HP maupun laptop, dilengkapi template Kurikulum Merdeka dan kalkulator rubrik kebugaran siswa.',
    published: true,
  },
  {
    id: 'demo-p3',
    title: 'Brand Identity & UI/UX Bento Ecosystem',
    category: 'Content Creation',
    summary:
      'Konsep visual modern bertema iOS Dark-Glass Bento untuk portal edukasi, kanal pembelajaran, dan katalog produk digital.',
    imageUrl: buildSvgThumb(
      'BRAND IDENTITY',
      'UI/UX Bento Digital Ecosystem',
      'Desain Portal Edukasi & Personal Branding',
      '#a855f7',
      '#38bdf8'
    ),
    body: 'Perancangan identitas visual menyeluruh mulai dari sistem desain Bento iOS, palet warna adaptif gelap/terang, hingga aset thumbnail konten multi-platform.',
    published: true,
  },
  {
    id: 'demo-p4',
    title: 'GAME PEMANASAN PJOK SD FASE A KELAS 1-2',
    category: 'Graphic Design',
    summary:
      'Desain media & permainan pemanasan PJOK khusus SD Fase A (Kelas 1–2) yang tersedia melalui katalog resmi Lynk.id Ari Sensei.',
    imageUrl: buildSvgThumb(
      'KARYA DESAIN · LYNK.ID',
      'Game Pemanasan PJOK SD',
      'Fase A Kelas 1–2 · Media Visual Interaktif',
      '#f59e0b',
      '#38bdf8'
    ),
    body: 'Karya desain permainan pemanasan PJOK untuk siswa SD Fase A (Kelas 1–2). Akses langsung karya lengkapnya di https://lynk.id/arisensei/xg8ypq9y8ze6',
    published: true,
  },
];

export function normalizeLink(url = ''): string {
  const clean = String(url).trim();
  if (!clean) return '';
  if (/^(javascript|vbscript|data|file):/i.test(clean)) return '';
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(clean)) return clean;
  if (/^[a-z][a-z0-9+.-]*:/i.test(clean)) return '';
  return 'https://' + clean;
}

export function sanitizeVaultHref(url = ''): string {
  const clean = String(url).trim();
  if (!clean) return '';
  if (/^data:text\/html/i.test(clean)) return '';
  if (/^data:[a-z0-9.+/-]+(?:;[a-z0-9=._-]+)*,/i.test(clean)) {
    return clean;
  }
  return normalizeLink(clean);
}

export function resolveSafeImageUrl(
  url?: string,
  fallbackTitle = 'ARI SENSEI',
  fallbackCategory = 'DIGITAL ECOSYSTEM',
  kind?: string
): string {
  const clean = String(url || '').trim();
  const isSafeImage =
    clean &&
    (/^https?:\/\//i.test(clean) ||
      /^data:image\//i.test(clean) ||
      /^(\/|assets\/|\.?\.\/)/i.test(clean));
  if (!isSafeImage) {
    const isPortfolio = kind === 'portfolio';
    return buildSvgThumb(
      fallbackCategory.toUpperCase().slice(0, 22),
      fallbackTitle.slice(0, 28),
      'Pak Ari Sensei · Personal Digital Ecosystem',
      isPortfolio ? '#818cf8' : '#38bdf8',
      isPortfolio ? '#a855f7' : '#0ea5e9'
    );
  }
  return clean;
}

export interface AdSenseReadinessCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

export function evaluateAdSenseReadiness(
  settings: SiteSettings,
  articles: ContentItem[],
  portfolio: ContentItem[]
): {
  score: number;
  checks: AdSenseReadinessCheck[];
} {
  const publishedArticles = articles.filter((a) => a.published);
  const richArticles = publishedArticles.filter((a) => (a.body || '').trim().length >= 300);
  const withThumbnails = publishedArticles.filter((a) => Boolean((a.imageUrl || '').trim()));
  const hasAuthorIdentity =
    Boolean(settings.fullName?.trim()) &&
    Boolean(settings.aboutBio?.trim()) &&
    settings.aboutBio.trim().length >= 80;
  const hasValidContact =
    Boolean(settings.socials?.email?.trim()) || Boolean(settings.socials?.whatsapp?.trim());
  const hasPublisherId = /^ca-pub-\d{10,20}$/i.test((settings.adsense?.publisherId || '').trim());

  const checks: AdSenseReadinessCheck[] = [
    {
      id: 'original-articles',
      label: 'Artikel Orisinal & Mendalam (High-Value Content)',
      passed: richArticles.length >= 3,
      detail: `${richArticles.length} artikel panjang tersedia (Syarat lolos AdSense: konten teks edukatif yang lengkap dan bukan halaman kosong).`,
    },
    {
      id: 'visual-thumbnails',
      label: 'Thumbnail & Media Visual Bebas Broken Image',
      passed: withThumbnails.length === publishedArticles.length && portfolio.length >= 2,
      detail: 'Seluruh artikel & portofolio memiliki gambar thumbnail valid dengan fallback SVG otomatis.',
    },
    {
      id: 'legal-pages',
      label: 'Halaman Wajib AdSense (Privacy Policy, Terms, Disclaimer, About, Contact)',
      passed: true,
      detail: 'Halaman Kebijakan Privasi (Cookie DART Google), Ketentuan Layanan, Disclaimer, Profil, dan Kontak aktif.',
    },
    {
      id: 'navigation-ux',
      label: 'Struktur Navigasi Menu Bar Jelas & Mobile-Friendly',
      passed: getEnabledMenuItems(settings.menuItems).length >= 4,
      detail: `${getEnabledMenuItems(settings.menuItems).length} menu navigasi aktif dan responsif di semua ukuran layar.`,
    },
    {
      id: 'author-eat',
      label: 'Kredibilitas Penulis (E-E-A-T: Ariansyah Imran, S.Pd., Gr.)',
      passed: hasAuthorIdentity && hasValidContact,
      detail: 'Profil pendidik bersertifikasi, biografi lengkap, dan saluran kontak resmi terverifikasi.',
    },
    {
      id: 'publisher-id',
      label: 'Konfigurasi Google AdSense Publisher ID (ca-pub-*)',
      passed: hasPublisherId,
      detail: hasPublisherId
        ? `Terhubung dengan Publisher ID: ${settings.adsense.publisherId}`
        : 'Masukkan Publisher ID ca-pub-XXXXXXXXXXXX Anda di tab Monetisasi AdSense.',
    },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);
  return { score, checks };
}

export function getEnabledMenuItems(items?: MenuItemConfig[]): MenuItemConfig[] {
  const source = Array.isArray(items) && items.length > 0 ? items : DEFAULT_MENU_ITEMS;
  return source.filter((item) => item.enabled !== false && Boolean(item.label?.trim()));
}

export function upsertMenuItem(
  items: MenuItemConfig[],
  payload: Omit<MenuItemConfig, 'id'>,
  editId?: string
): MenuItemConfig[] {
  const cleanLabel = (payload.label || '').trim().toUpperCase() || 'MENU';
  const normalizedUrl = payload.type === 'link' ? normalizeLink(payload.url || '') : '';
  const cleanItem: Omit<MenuItemConfig, 'id'> = {
    label: cleanLabel,
    type: payload.type,
    page: payload.type === 'page' ? payload.page || 'home' : 'home',
    url: normalizedUrl,
    openInNewTab: Boolean(payload.openInNewTab),
    enabled: payload.enabled !== false,
  };

  if (editId) {
    const idx = items.findIndex((x) => x.id === editId);
    if (idx > -1) {
      const copy = [...items];
      copy[idx] = { id: editId, ...cleanItem };
      return copy;
    }
  }
  return [...items, { id: 'menu-' + Date.now(), ...cleanItem }];
}

export function removeMenuItem(items: MenuItemConfig[], id: string): MenuItemConfig[] {
  return items.filter((x) => x.id !== id);
}

export function moveMenuItem(
  items: MenuItemConfig[],
  id: string,
  direction: 'up' | 'down'
): MenuItemConfig[] {
  const idx = items.findIndex((x) => x.id === id);
  if (idx === -1) return items;
  const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (targetIdx < 0 || targetIdx >= items.length) return items;
  const copy = [...items];
  const temp = copy[idx];
  copy[idx] = copy[targetIdx];
  copy[targetIdx] = temp;
  return copy;
}

export function getPrimaryContactLink(socials: SocialLinks): string {
  return (
    normalizeLink(
      socials.whatsapp || socials.instagram || socials.lynkid || socials.email
    ) || 'https://instagram.com/arhykbs'
  );
}

export function getActiveSocialItems(settings: SiteSettings): SocialDisplayItem[] {
  const soc = settings.socials || ({} as SocialLinks);
  const rawItems: Array<{
    key: keyof SocialLinks;
    label: string;
    desc: string;
    icon: string;
    badge: string;
    color: string;
  }> = [
    {
      key: 'instagram',
      label: 'Instagram',
      desc: settings.handle || 'Ikuti konten harian',
      icon: '◎',
      badge: 'IG',
      color: 'text-pink-400',
    },
    {
      key: 'facebook',
      label: 'Facebook',
      desc: 'Komunitas & update',
      icon: 'f',
      badge: 'FB',
      color: 'text-blue-400',
    },
    {
      key: 'youtube',
      label: 'YouTube',
      desc: 'Video edukasi & PJOK',
      icon: '▶',
      badge: 'YT',
      color: 'text-rose-400',
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      desc: 'Konten singkat kreatif',
      icon: '♪',
      badge: 'TT',
      color: 'text-cyan-400',
    },
    {
      key: 'lynkid',
      label: 'Lynk.id / Produk',
      desc: 'Katalog karya digital',
      icon: '↗',
      badge: 'LINK',
      color: 'text-emerald-400',
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      desc: 'Diskusi & kolaborasi',
      icon: '✆',
      badge: 'WA',
      color: 'text-green-400',
    },
    {
      key: 'email',
      label: 'Email Resmi',
      desc: 'Undangan & kerja sama',
      icon: '✉',
      badge: 'MAIL',
      color: 'text-amber-400',
    },
  ];

  return rawItems
    .map((item) => {
      const href = normalizeLink(soc[item.key]);
      return {
        ...item,
        href,
        isMail: href.startsWith('mailto:'),
      };
    })
    .filter((item) => Boolean(item.href));
}

export function extractCategories(items: ContentItem[], publishedOnly = true): string[] {
  const source = publishedOnly ? items.filter((x) => x.published) : items;
  return ['Semua', ...new Set(source.map((x) => x.category || 'Umum'))];
}

export function filterArticlesList(
  items: ContentItem[],
  activeCategory: string,
  searchQuery: string,
  publishedOnly = true
): ContentItem[] {
  const q = (searchQuery || '').trim().toLowerCase();
  const source = publishedOnly ? items.filter((x) => x.published) : items;
  return source.filter((x) => {
    const cat = x.category || 'Umum';
    const matchCat = activeCategory === 'Semua' || cat === activeCategory;
    const matchQ =
      !q ||
      (x.title || '').toLowerCase().includes(q) ||
      (x.summary || '').toLowerCase().includes(q) ||
      (x.body || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });
}

export function filterPortfolioList(
  items: ContentItem[],
  activeCategory: string,
  publishedOnly = true
): ContentItem[] {
  const source = publishedOnly ? items.filter((x) => x.published) : items;
  return source.filter(
    (x) => activeCategory === 'Semua' || (x.category || 'Umum') === activeCategory
  );
}

export function upsertContentItem(
  items: ContentItem[],
  payload: Omit<ContentItem, 'id'>,
  editId?: string
): ContentItem[] {
  const safePayload: Omit<ContentItem, 'id'> = {
    ...payload,
    imageUrl:
      (payload.imageUrl || '').trim() ||
      buildSvgThumb(
        (payload.category || 'ARI SENSEI').toUpperCase(),
        (payload.title || 'Konten Baru').slice(0, 28),
        'Pak Ari Sensei · Digital Ecosystem'
      ),
  };
  if (editId) {
    const idx = items.findIndex((x) => x.id === editId);
    if (idx > -1) {
      const copy = [...items];
      copy[idx] = { id: editId, ...safePayload };
      return copy;
    }
  }
  return [{ id: 'item-' + Date.now(), ...safePayload }, ...items];
}

export function removeContentItem(items: ContentItem[], id: string): ContentItem[] {
  return items.filter((x) => x.id !== id);
}

export function removeWhiteBgFromEdges(
  img: HTMLImageElement,
  threshold = 230
): string {
  const maxDim = 760;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return '';
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBgPixel = (idx: number) => {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3];
    if (a < 20) return true;
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    return minC >= threshold && maxC - minC <= 32;
  };

  const enqueue = (x: number, y: number) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBgPixel(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    data[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;
    if (x > 0) enqueue(x - 1, y);
    if (x < w - 1) enqueue(x + 1, y);
    if (y > 0) enqueue(x, y - 1);
    if (y < h - 1) enqueue(x, y + 1);
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

export function compressImageToDataUrl(
  img: HTMLImageElement,
  maxDim = 640,
  quality = 0.82
): string {
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', quality);
}

export function normalizeRtdbUrl(url = ''): string {
  let clean = String(url || '').trim();
  if (!clean) return '';
  if (/^(javascript|vbscript|data|file):/i.test(clean)) return '';
  if (!/^https?:\/\//i.test(clean)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(clean)) return '';
    clean = 'https://' + clean;
  }
  clean = clean.replace(/\/+$/, '');
  clean = clean.replace(/\.json$/i, '');
  clean = clean.replace(/\/+$/, '');
  try {
    const parsed = new URL(clean);
    if (!parsed.hostname || !parsed.hostname.includes('.')) return '';
    return `${parsed.protocol}//${parsed.host}${parsed.pathname === '/' ? '' : parsed.pathname}`;
  } catch {
    return '';
  }
}

export function formatFileSize(bytes = 0): string {
  const safe = Math.max(0, Number(bytes) || 0);
  if (safe < 1024) return `${safe} B`;
  if (safe < 1024 * 1024) return `${(safe / 1024).toFixed(1)} KB`;
  return `${(safe / (1024 * 1024)).toFixed(2)} MB`;
}

export function upsertVaultItem(
  items: VaultItem[],
  payload: Omit<VaultItem, 'id' | 'createdAt' | 'updatedAt'>,
  editId?: string
): VaultItem[] {
  const nowIso = new Date().toISOString();
  const cleanPayload = {
    title: (payload.title || 'Dokumen Tanpa Judul').trim().slice(0, 200),
    kind: payload.kind || 'document',
    category: (payload.category || 'Arsip').trim().slice(0, 80),
    fileName: (payload.fileName || '').trim().slice(0, 180),
    mimeType: (payload.mimeType || '').trim().slice(0, 120),
    sizeBytes: Math.max(0, Number(payload.sizeBytes) || 0),
    dataUrl: (payload.dataUrl || '').trim(),
    notes: (payload.notes || '').trim().slice(0, 10000),
  };

  if (editId) {
    const idx = items.findIndex((x) => x.id === editId);
    if (idx > -1) {
      const copy = [...items];
      copy[idx] = {
        ...copy[idx],
        ...cleanPayload,
        id: editId,
        updatedAt: nowIso,
      };
      return copy;
    }
  }

  return [
    {
      id: 'vault-' + Date.now(),
      ...cleanPayload,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    ...items,
  ];
}

export function removeVaultItem(items: VaultItem[], id: string): VaultItem[] {
  return items.filter((x) => x.id !== id);
}

export function filterVaultItems(
  items: VaultItem[],
  kindFilter: 'all' | VaultItemKind,
  searchQuery: string
): VaultItem[] {
  const q = (searchQuery || '').trim().toLowerCase();
  return items.filter((x) => {
    const matchKind = kindFilter === 'all' || x.kind === kindFilter;
    const matchQ =
      !q ||
      (x.title || '').toLowerCase().includes(q) ||
      (x.category || '').toLowerCase().includes(q) ||
      (x.fileName || '').toLowerCase().includes(q) ||
      (x.notes || '').toLowerCase().includes(q);
    return matchKind && matchQ;
  });
}

export function buildFullBackupPayload(params: {
  siteSettings: SiteSettings;
  articles: ContentItem[];
  portfolio: ContentItem[];
  vaultItems: VaultItem[];
  source?: string;
}): FullBackupPayload {
  return {
    version: 2,
    source: params.source || 'ari-sensei-cms',
    exportedAt: new Date().toISOString(),
    siteSettings: params.siteSettings,
    articles: Array.isArray(params.articles) ? params.articles : [],
    portfolio: Array.isArray(params.portfolio) ? params.portfolio : [],
    vaultItems: Array.isArray(params.vaultItems) ? params.vaultItems : [],
  };
}

export function parseBackupPayload(raw: unknown): {
  valid: boolean;
  error?: string;
  siteSettings?: Partial<SiteSettings>;
  articles?: ContentItem[];
  portfolio?: ContentItem[];
  vaultItems?: VaultItem[];
  exportedAt?: string;
} {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: 'Format backup tidak valid atau kosong.' };
  }
  const obj = raw as Record<string, unknown>;
  const hasSettings = Boolean(obj.siteSettings && typeof obj.siteSettings === 'object');
  const hasArticles = Array.isArray(obj.articles);
  const hasPortfolio = Array.isArray(obj.portfolio);
  const hasVault = Array.isArray(obj.vaultItems);

  if (!hasSettings && !hasArticles && !hasPortfolio && !hasVault) {
    return {
      valid: false,
      error: 'Data backup tidak memiliki bagian siteSettings, articles, portfolio, maupun vaultItems.',
    };
  }

  return {
    valid: true,
    siteSettings: hasSettings ? (obj.siteSettings as Partial<SiteSettings>) : undefined,
    articles: hasArticles ? (obj.articles as ContentItem[]) : undefined,
    portfolio: hasPortfolio ? (obj.portfolio as ContentItem[]) : undefined,
    vaultItems: hasVault ? (obj.vaultItems as VaultItem[]) : undefined,
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : undefined,
  };
}

export type ActiveNeonColor = 'red' | 'green' | 'blue' | 'yellow';
export type NeonThemeMode = 'default' | ActiveNeonColor;

export interface NeonThemeOption {
  id: ActiveNeonColor;
  label: string;
  shortLabel: string;
  glowHex: string;
}

export const NEON_THEME_OPTIONS: Record<ActiveNeonColor, NeonThemeOption> = {
  red: {
    id: 'red',
    label: 'Lampu Neon Merah',
    shortLabel: 'Neon Merah',
    glowHex: '#ff2a5f',
  },
  green: {
    id: 'green',
    label: 'Lampu Neon Hijau',
    shortLabel: 'Neon Hijau',
    glowHex: '#00e676',
  },
  blue: {
    id: 'blue',
    label: 'Lampu Neon Biru',
    shortLabel: 'Neon Biru',
    glowHex: '#00b8ff',
  },
  yellow: {
    id: 'yellow',
    label: 'Lampu Neon Kuning',
    shortLabel: 'Neon Kuning',
    glowHex: '#ffd60a',
  },
};

const VALID_NEON_THEMES: ReadonlySet<string> = new Set([
  'default',
  'red',
  'green',
  'blue',
  'yellow',
]);

export function isValidNeonTheme(val: unknown): val is NeonThemeMode {
  return typeof val === 'string' && VALID_NEON_THEMES.has(val);
}

export function toggleNeonTheme(
  current: NeonThemeMode,
  target: ActiveNeonColor
): NeonThemeMode {
  return current === target ? 'default' : target;
}

const DIRECT_EXTERNAL_HOSTS: ReadonlySet<string> = new Set([
  'wa.me',
  'api.whatsapp.com',
  'chat.whatsapp.com',
]);

const EMBED_BLOCKED_HOSTS: ReadonlyArray<string> = [
  'sites.google.com',
  'murid.kemendikdasmen.go.id',
  'todilaling-digital-hub.vercel.app',
  'lynk.id',
  'instagram.com',
  'facebook.com',
  'fb.com',
  'tiktok.com',
  'youtube.com',
  'youtu.be',
];

export function shouldInterceptExternalLink(
  rawHref: string,
  currentOrigin?: string
): boolean {
  const trimmed = (rawHref || '').trim();
  if (!trimmed || trimmed.startsWith('#')) return false;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('mailto:') ||
    lower.startsWith('tel:') ||
    lower.startsWith('sms:') ||
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('blob:')
  ) {
    return false;
  }
  try {
    const parsed = new URL(trimmed, currentOrigin || 'https://example.invalid');
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    if (currentOrigin && parsed.origin === currentOrigin) return false;
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (DIRECT_EXTERNAL_HOSTS.has(host)) return false;
    return true;
  } catch {
    return false;
  }
}

export function isEmbedBlockedHost(rawHref: string): boolean {
  try {
    const parsed = new URL(rawHref);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    return EMBED_BLOCKED_HOSTS.some(
      (blocked) => host === blocked || host.endsWith(`.${blocked}`)
    );
  } catch {
    return false;
  }
}

export function getLinkHostLabel(rawHref: string): string {
  try {
    const parsed = new URL(rawHref);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawHref;
  }
}

export function extractFirebaseAuthCode(err: unknown): string {
  if (err && typeof err === 'object' && 'code' in err) {
    return String((err as { code?: unknown }).code || '').trim();
  }
  const msg = err instanceof Error ? err.message : String(err || '');
  const match = msg.match(/\b(auth\/[a-z0-9-]+)\b/i);
  return match ? match[1].toLowerCase() : '';
}

export function shouldFallbackToRedirectAuth(errorCode: string): boolean {
  const code = String(errorCode || '').trim().toLowerCase();
  return (
    code === 'auth/popup-blocked' ||
    code === 'auth/operation-not-supported-in-this-environment' ||
    code === 'auth/web-storage-unsupported'
  );
}

export function formatFirebaseAuthError(err: unknown, currentHost?: string): string {
  const code = extractFirebaseAuthCode(err);
  const hostLabel = (currentHost || '').trim() || 'domain website Anda';
  switch (code) {
    case 'auth/unauthorized-domain':
      return `Domain "${hostLabel}" belum terdaftar di Firebase project "gen-lang-client-0621748726" → Authentication → Settings → Authorized domains (tulis tanpa https:// dan tanpa / di akhir).`;
    case 'auth/popup-blocked':
      return 'Popup login Google diblokir oleh browser. Mengalihkan ke halaman login Google...';
    case 'auth/popup-closed-by-user':
      return 'Jendela login Google ditutup sebelum selesai. Klik ulang tombol Login Google atau gunakan opsi "Login via Halaman Google" di bawah.';
    case 'auth/cancelled-popup-request':
      return 'Permintaan login dibatalkan karena ada jendela login lain yang masih terbuka. Silakan klik ulang.';
    case 'auth/operation-not-allowed':
      return 'Provider Google Sign-In belum aktif di Firebase Console → Authentication → Sign-in method.';
    case 'auth/network-request-failed':
      return 'Gagal terhubung ke server Google. Periksa koneksi internet Anda lalu coba kembali.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email atau password admin tidak sesuai. Disarankan menggunakan tombol Login dengan Akun Google (Gmail).';
    default:
      return err instanceof Error ? err.message : 'Gagal masuk ke akun Google Admin.';
  }
}

export type FontPresetId = 'modern' | 'friendly' | 'editorial' | 'minimal';

export interface FontPresetOption {
  id: FontPresetId;
  label: string;
  desc: string;
  previewFont: string;
}

export const FONT_PRESET_OPTIONS: FontPresetOption[] = [
  {
    id: 'modern',
    label: 'Modern',
    desc: 'Inter & Anton · Tajam',
    previewFont: "'Inter', system-ui, sans-serif",
  },
  {
    id: 'friendly',
    label: 'Ramah',
    desc: 'Poppins · Edukatif',
    previewFont: "'Poppins', system-ui, sans-serif",
  },
  {
    id: 'editorial',
    label: 'Editorial',
    desc: 'Fraunces & Nunito',
    previewFont: "'Fraunces', Georgia, serif",
  },
  {
    id: 'minimal',
    label: 'Minimalis',
    desc: 'DM Sans · Bersih',
    previewFont: "'DM Sans', system-ui, sans-serif",
  },
];

const VALID_FONT_PRESETS: ReadonlySet<string> = new Set(
  FONT_PRESET_OPTIONS.map((f) => f.id)
);

export function isValidFontPreset(value: unknown): value is FontPresetId {
  return typeof value === 'string' && VALID_FONT_PRESETS.has(value);
}

