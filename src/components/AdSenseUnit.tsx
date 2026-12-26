import React, { useEffect, useRef } from 'react';
import { AdSenseConfig, PageName } from '../utils/cmsLogic';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSenseUnitProps {
  adsense?: AdSenseConfig;
  slotType: 'header' | 'inArticle' | 'footer';
  onNavigatePage?: (page: PageName) => void;
  className?: string;
}

export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({
  adsense,
  slotType,
  onNavigatePage,
  className = '',
}) => {
  const pushedRef = useRef(false);

  const enabled = adsense?.enabled !== false;
  const pubId = (adsense?.publisherId || '').trim();
  const isDemoPubId = !pubId || pubId === 'ca-pub-6421344123080000';
  const isValidPubId = /^ca-pub-\d{10,20}$/i.test(pubId);

  const slotId =
    slotType === 'header'
      ? (adsense?.headerSlotId || '').trim()
      : slotType === 'inArticle'
      ? (adsense?.inArticleSlotId || '').trim()
      : (adsense?.footerSlotId || '').trim();

  const DEMO_SLOT_IDS = new Set(['8829104411', '8829104422', '8829104433']);
  const isValidSlotId = /^\d{6,20}$/.test(slotId) && !DEMO_SLOT_IDS.has(slotId);

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1');

  const canRenderLiveAd =
    enabled && isValidPubId && !isDemoPubId && isValidSlotId && !isLocalhost;

  useEffect(() => {
    if (!canRenderLiveAd || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense push timing errors
    }
  }, [canRenderLiveAd, slotId, pubId]);

  if (!enabled) return null;

  if (canRenderLiveAd) {
    return (
      <aside
        aria-label="Ruang Iklan Sponsor Google AdSense"
        className={`bento-glass rounded-2xl p-3 text-center overflow-hidden ${className}`}
      >
        <div
          className="text-[9px] font-bold tracking-[0.22em] uppercase mb-1.5 opacity-60"
          style={{ color: 'var(--text-muted)' }}
        >
          SPONSORED · GOOGLE ADSENSE
        </div>
        <ins
          className="adsbygoogle block w-full min-h-[90px]"
          data-ad-client={pubId}
          data-ad-slot={slotId}
          data-ad-format={slotType === 'inArticle' ? 'fluid' : 'auto'}
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  if (adsense?.showPlaceholderWhenEmpty === false) {
    return null;
  }

  const copyMap = {
    header: {
      badge: 'PARTNER EDUKASI & ADSENSE READY',
      title: 'Ruang Sponsor & Ekosistem Perangkat Ajar PJOK',
      desc: 'Slot banner responsif terintegrasi Google AdSense tanpa mengganggu tampilan Hero Bento.',
      cta: 'Lihat Karya Digital ↗',
      target: 'products' as PageName,
    },
    inArticle: {
      badge: 'REKOMENDASI PEMBELAJARAN · IN-ARTICLE AD',
      title: 'Tingkatkan Produktivitas Guru dengan Asisten Digital & Modul PJOK',
      desc: 'Penempatan unit iklan High-CTR di tengah/bawah artikel edukatif.',
      cta: 'Eksplorasi Pusat Belajar ↗',
      target: 'learning' as PageName,
    },
    footer: {
      badge: 'KOLABORASI & MONETISASI RESMI',
      title: 'Slot Multiplex Footer · Kepatuhan Penuh Google AdSense',
      desc: 'Didukung halaman Kebijakan Privasi, Terms of Service, Disclaimer & E-E-A-T Penulis.',
      cta: 'Baca Kebijakan Privasi',
      target: 'privacy' as PageName,
    },
  };

  const info = copyMap[slotType];

  return (
    <aside
      aria-label="Informasi Partner & Slot AdSense"
      className={`bento-glass rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-[9px] font-extrabold tracking-[0.2em] uppercase text-sky-400">
            {info.badge}
          </span>
        </div>
        <div className="font-grotesk text-xs sm:text-sm font-bold truncate">
          {info.title}
        </div>
        <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
          {info.desc}
        </p>
      </div>
      {onNavigatePage && (
        <button
          type="button"
          onClick={() => onNavigatePage(info.target)}
          className="px-3.5 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500 hover:text-white border border-sky-400/30 text-[11px] font-bold transition whitespace-nowrap shrink-0 cursor-pointer"
        >
          {info.cta}
        </button>
      )}
    </aside>
  );
};
