import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { useOnlineStatus, usePWAInstall } from '../utils/usePWAInstall';

interface PWAInstallButtonProps {
  onInstalled?: (msg: string) => void;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  onInstalled,
  compact = false,
}) => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isInIframe,
    isInAppBrowser,
    swReady,
    install,
  } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [installing, setInstalling] = useState(false);

  if (isInstalled) {
    return null;
  }

  const currentUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://portofolio-pak-ari-sensei.vercel.app/';

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      onInstalled?.('Link aplikasi berhasil disalin!');
      setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      onInstalled?.('Salin URL dari kolom alamat browser.');
    }
  };

  const handleClick = async () => {
    if (isInstallable) {
      setInstalling(true);
      const result = await install();
      setInstalling(false);
      if (result === 'accepted') {
        onInstalled?.('Aplikasi ARI SENSEI berhasil diinstall!');
        return;
      }
      if (result === 'dismissed') {
        onInstalled?.('Pemasangan dibatalkan. Anda dapat mencoba lagi lewat menu browser.');
        return;
      }
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <button
        type="button"
        id={compact ? 'pwaInstallBtnMobile' : 'pwaInstallBtn'}
        onClick={handleClick}
        disabled={installing}
        aria-label="Install Aplikasi ARI SENSEI"
        data-install-ready={isInstallable ? 'true' : 'false'}
        title={
          isInstallable
            ? 'Klik untuk langsung install aplikasi ARI SENSEI'
            : 'Install Aplikasi ARI SENSEI (PWA)'
        }
        className={
          compact
            ? `w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider flex items-center justify-between cursor-pointer transition ${
                isInstallable
                  ? 'text-slate-950 bg-sky-400 hover:bg-sky-300 border border-sky-300 shadow-lg shadow-sky-500/20'
                  : 'text-sky-400 bg-sky-500/10 border border-sky-400/30 hover:bg-sky-500/20'
              }`
            : `px-2.5 lg:px-3.5 py-1.5 lg:py-2 rounded-full text-[10px] lg:text-[11px] font-bold tracking-wider lg:tracking-widest border transition flex items-center gap-1 lg:gap-1.5 cursor-pointer whitespace-nowrap ${
                isInstallable
                  ? 'bg-sky-400 hover:bg-sky-300 border-sky-300 text-slate-950 shadow-md shadow-sky-500/25'
                  : 'bg-sky-500/15 hover:bg-sky-500/25 border-sky-400/35 text-sky-300'
              }`
        }
      >
        <span className="flex items-center gap-1.5">
          {isInstallable && (
            <span
              className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse shrink-0"
              aria-hidden="true"
            />
          )}
          <svg
            className="w-3.5 h-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          <span>
            {installing ? (
              'MEMASANG...'
            ) : compact ? (
              isInstallable ? (
                'INSTALL SEKARANG (PWA)'
              ) : (
                'INSTALL APLIKASI (PWA)'
              )
            ) : (
              <>
                INSTALL<span className="hidden lg:inline"> APP</span>
              </>
            )}
          </span>
        </span>
        {compact && <span className="text-[10px] opacity-80">{isInstallable ? '↓' : '↗'}</span>}
      </button>

      {showGuideModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            id="pwaGuideModal"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowGuideModal(false);
            }}
            className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              className="w-full max-w-md rounded-[28px] border border-white/20 p-6 shadow-2xl my-auto"
              style={{ background: 'var(--modal-bg)', color: 'var(--text-main)' }}
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="./pwa-192x192.png"
                    alt="ARI SENSEI PWA Icon"
                    className="w-12 h-12 rounded-2xl border border-sky-400/35 shadow-md"
                  />
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-sky-400 block">
                      PROGRESSIVE WEB APP
                    </span>
                    <h3 className="font-display text-2xl tracking-wider">
                      INSTALL ARI SENSEI
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  id="closePwaGuideBtn"
                  onClick={() => setShowGuideModal(false)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {isInIframe ? (
                <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/35 text-xs leading-relaxed">
                  <div className="font-bold text-amber-300 mb-1">
                    Dialog install diblokir di dalam pratinjau
                  </div>
                  <p className="opacity-90 mb-3">
                    Browser tidak mengizinkan pemasangan aplikasi langsung dari dalam bingkai
                    pratinjau (iframe). Buka aplikasi di tab baru untuk memunculkan tombol install
                    asli.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={currentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[140px] text-center py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold tracking-wider transition"
                    >
                      BUKA DI TAB BARU ↗
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyUrl}
                      className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 font-bold tracking-wider transition cursor-pointer"
                    >
                      {copiedUrl ? 'TERSALIN ✓' : 'SALIN LINK'}
                    </button>
                  </div>
                </div>
              ) : isInAppBrowser ? (
                <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/35 text-xs leading-relaxed">
                  <div className="font-bold text-amber-300 mb-1">
                    Dibuka dari browser dalam aplikasi (in-app)
                  </div>
                  <p className="opacity-90 mb-3">
                    Browser internal seperti WhatsApp/Instagram/TikTok tidak mendukung install PWA.
                    Salin link lalu buka langsung di Google Chrome atau Safari.
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="w-full py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold tracking-wider transition cursor-pointer"
                  >
                    {copiedUrl ? 'LINK TERSALIN ✓' : 'SALIN LINK APLIKASI'}
                  </button>
                </div>
              ) : (
                <div className="mb-4 px-3.5 py-2.5 rounded-2xl bg-sky-500/10 border border-sky-400/30 flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-sky-300 flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        swReady ? 'bg-emerald-400' : 'bg-sky-400 animate-pulse'
                      }`}
                    />
                    {swReady
                      ? 'Aplikasi siap dipasang lewat menu browser'
                      : 'Menunggu browser mengaktifkan dialog install'}
                  </span>
                </div>
              )}

              {isIOS ? (
                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="font-bold text-sky-400 mb-1">
                      iPhone / iPad (Safari)
                    </div>
                    <ol className="list-decimal list-inside space-y-1 opacity-90">
                      <li>
                        Ketuk tombol <strong>Share (Bagikan)</strong> di bilah Safari.
                      </li>
                      <li>
                        Pilih <strong>Add to Home Screen (Tambah ke Layar Utama)</strong>.
                      </li>
                      <li>
                        Ketuk <strong>Add (Tambah)</strong> di pojok kanan atas.
                      </li>
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="font-bold text-sky-400 mb-1">
                      Desktop (Chrome / Edge / Brave)
                    </div>
                    <p className="opacity-85">
                      Klik ikon <strong>Install (⊕ / komputer)</strong> di kanan kolom alamat URL,
                      atau menu <strong>⋮ → Simpan dan Bagikan → Instal sebagai aplikasi</strong>.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="font-bold text-sky-400 mb-1">
                      Android (Google Chrome)
                    </div>
                    <p className="opacity-85">
                      Ketuk menu <strong>⋮</strong> di kanan atas Chrome, lalu pilih{' '}
                      <strong>Instal aplikasi</strong> / <strong>Tambahkan ke Layar utama</strong>.
                    </p>
                  </div>
                </div>
              )}

              {!isInIframe && !isInAppBrowser && (
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="mt-3 w-full py-2 rounded-xl bg-white/10 hover:bg-white/15 font-bold text-[11px] tracking-wider transition cursor-pointer"
                >
                  {copiedUrl ? 'LINK TERSALIN ✓' : 'SALIN LINK UNTUK CHROME / SAFARI'}
                </button>
              )}

              <button
                type="button"
                id="confirmClosePwaGuideBtn"
                onClick={() => setShowGuideModal(false)}
                className="mt-2.5 w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs tracking-wider cursor-pointer"
              >
                MENGERTI & TUTUP
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      id="offlineIndicator"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-amber-500/95 px-4 py-2 text-xs font-bold text-slate-950 shadow-xl"
    >
      <span className="h-2 w-2 rounded-full bg-slate-950 animate-pulse" />
      Mode Offline — Menampilkan data tersimpan
    </div>
  );
};
