import React, { useEffect, useState } from 'react';
import { getLinkHostLabel, isEmbedBlockedHost, normalizeLink } from '../utils/cmsLogic';

export interface InAppViewerTarget {
  url: string;
  title: string;
}

interface InAppViewerModalProps {
  target: InAppViewerTarget | null;
  onClose: () => void;
  onGoHome: () => void;
  onToast?: (msg: string) => void;
}

export const InAppViewerModal: React.FC<InAppViewerModalProps> = ({
  target,
  onClose,
  onGoHome,
  onToast,
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [forceEmbed, setForceEmbed] = useState(false);

  const safeUrl = target ? normalizeLink(target.url) : '';
  const hostLabel = safeUrl ? getLinkHostLabel(safeUrl) : '';
  const knownBlocked = safeUrl ? isEmbedBlockedHost(safeUrl) : false;
  const showIframe = Boolean(safeUrl && (!knownBlocked || forceEmbed));

  useEffect(() => {
    setForceEmbed(false);
    setReloadKey(0);
    setIsLoading(true);
  }, [target?.url]);

  useEffect(() => {
    if (!target) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [target, onClose]);

  useEffect(() => {
    if (!target || !showIframe || !isLoading) return;
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [target, showIframe, isLoading, reloadKey]);

  if (!target || !safeUrl) return null;

  const handleReload = () => {
    setIsLoading(true);
    setReloadKey((prev) => prev + 1);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(safeUrl);
      onToast?.('Tautan berhasil disalin');
    } catch {
      onToast?.('Tidak dapat menyalin tautan otomatis');
    }
  };

  return (
    <div
      id="inAppViewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Tampilan aplikasi: ${target.title || hostLabel}`}
      className="fixed inset-0 z-[120] flex flex-col"
      style={{ backgroundColor: 'var(--bg-base)' }}
    >
      {/* Top In-App Navigation Bar */}
      <header
        className="shrink-0 px-2.5 sm:px-4 py-2 sm:py-2.5 border-b flex items-center justify-between gap-2 backdrop-blur-xl"
        style={{
          backgroundColor: 'var(--nav-bg-color)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali ke halaman sebelumnya"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full border text-[11px] sm:text-xs font-extrabold transition cursor-pointer hover:bg-sky-500/20"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-main)',
            }}
          >
            <span aria-hidden="true">←</span>
            <span>Kembali</span>
          </button>
          <button
            type="button"
            onClick={onGoHome}
            title="Kembali ke Home"
            aria-label="Kembali ke Home"
            className="inline-flex items-center justify-center gap-1 w-8 h-8 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2 rounded-full border text-[11px] sm:text-xs font-extrabold transition cursor-pointer shrink-0"
            style={{
              borderColor: 'var(--accent-neon-border)',
              backgroundColor: 'var(--accent-neon-soft)',
              color: 'var(--accent-neon)',
            }}
          >
            <span aria-hidden="true">⌂</span>
            <span className="hidden sm:inline">Home</span>
          </button>
        </div>

        <div className="min-w-0 flex-1 text-center px-1">
          <div
            className="text-[11px] sm:text-xs font-extrabold truncate font-grotesk"
            style={{ color: 'var(--text-main)' }}
          >
            {target.title || hostLabel}
          </div>
          <div
            className="text-[9.5px] sm:text-[10.5px] truncate opacity-75"
            style={{ color: 'var(--text-muted)' }}
          >
            {hostLabel}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {showIframe && (
            <button
              type="button"
              onClick={handleReload}
              title="Muat ulang halaman"
              aria-label="Muat ulang halaman"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center text-sm font-bold transition cursor-pointer hover:bg-sky-500/20"
              style={{
                borderColor: 'var(--border-soft)',
                color: 'var(--text-main)',
              }}
            >
              ↻
            </button>
          )}
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-external-direct="true"
            title="Buka di browser eksternal"
            aria-label="Buka di browser eksternal"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border text-[10px] sm:text-[11px] font-bold transition hover:bg-sky-500/20 whitespace-nowrap"
            style={{
              borderColor: 'var(--border-soft)',
              color: 'var(--text-sub)',
            }}
          >
            <span className="hidden sm:inline">Browser</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {/* Thin Progress Indicator */}
      {showIframe && isLoading && (
        <div
          className="h-0.5 w-full overflow-hidden shrink-0"
          style={{ backgroundColor: 'var(--border-soft)' }}
          aria-hidden="true"
        >
          <div
            className="h-full w-2/5 animate-pulse rounded-full"
            style={{ backgroundColor: 'var(--accent-neon)' }}
          />
        </div>
      )}

      {/* Body */}
      <div className="relative flex-1 w-full min-h-0 overflow-hidden">
        {showIframe ? (
          <iframe
            key={`${safeUrl}-${reloadKey}`}
            src={safeUrl}
            title={target.title || hostLabel}
            onLoad={() => setIsLoading(false)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-modals"
            allow="fullscreen; clipboard-write; autoplay; camera; microphone"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0 bg-white"
          />
        ) : (
          <div className="w-full h-full overflow-y-auto flex items-center justify-center p-5 sm:p-8">
            <div
              className="w-full max-w-md rounded-3xl border p-6 sm:p-8 text-center shadow-2xl space-y-5"
              style={{
                backgroundColor: 'var(--modal-bg)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <div
                className="w-14 h-14 mx-auto rounded-2xl border flex items-center justify-center text-2xl"
                style={{
                  backgroundColor: 'var(--accent-neon-soft)',
                  borderColor: 'var(--accent-neon-border)',
                  color: 'var(--accent-neon)',
                }}
              >
                🌐
              </div>

              <div className="space-y-2">
                <div
                  className="text-[10px] font-extrabold tracking-[0.2em] uppercase"
                  style={{ color: 'var(--accent-neon)' }}
                >
                  PROTEKSI KEAMANAN SITUS TUJUAN
                </div>
                <h2
                  className="font-grotesk text-lg sm:text-xl font-extrabold leading-snug"
                  style={{ color: 'var(--text-main)' }}
                >
                  {target.title || hostLabel}
                </h2>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: 'var(--text-sub)' }}
                >
                  Situs <strong className="font-bold">{hostLabel}</strong> membatasi penayangan langsung di dalam bingkai aplikasi demi keamanan (kebijakan <em>X-Frame-Options</em>). Anda tetap bisa membukanya langsung tanpa kehilangan posisi halaman ini.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-external-direct="true"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-extrabold tracking-wide transition"
                >
                  Buka {hostLabel} ↗
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="py-2.5 px-3 rounded-xl border text-[11px] font-bold transition hover:bg-sky-500/15 cursor-pointer"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-main)',
                    }}
                  >
                    Salin Tautan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsLoading(true);
                      setForceEmbed(true);
                    }}
                    className="py-2.5 px-3 rounded-xl border text-[11px] font-bold transition hover:bg-sky-500/15 cursor-pointer"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-main)',
                    }}
                  >
                    Coba Muat di Sini
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-3 rounded-xl border text-[11px] font-bold transition hover:bg-sky-500/15 cursor-pointer"
                    style={{
                      borderColor: 'var(--border-soft)',
                      color: 'var(--text-sub)',
                    }}
                  >
                    ← Kembali
                  </button>
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="py-2.5 px-3 rounded-xl border text-[11px] font-extrabold transition cursor-pointer"
                    style={{
                      borderColor: 'var(--accent-neon-border)',
                      backgroundColor: 'var(--accent-neon-soft)',
                      color: 'var(--accent-neon)',
                    }}
                  >
                    ⌂ Ke Home
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
