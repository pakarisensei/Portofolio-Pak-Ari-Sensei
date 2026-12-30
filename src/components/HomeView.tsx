import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ActiveNeonColor,
  ContentItem,
  FONT_PRESET_OPTIONS,
  FontPresetId,
  HERO_STAGE_REFERENCE,
  NeonThemeMode,
  PageName,
  SiteSettings,
  clampHeroTransform,
  computeHeroStageLayout,
  normalizeLink,
} from '../utils/cmsLogic';
import { AdSenseUnit } from './AdSenseUnit';

interface HomeViewProps {
  siteSettings: SiteSettings;
  articles: ContentItem[];
  theme: 'dark' | 'light';
  neonTheme: NeonThemeMode;
  fontPreset: FontPresetId;
  onToggleTheme: () => void;
  onToggleNeonTheme: (color: ActiveNeonColor) => void;
  onSelectFontPreset: (preset: FontPresetId) => void;
  onNavigatePage: (page: PageName) => void;
  onJump: (target: PageName | 'contact') => void;
  onOpenAdmin: (initialTab?: string) => void;
  onOpenDetail: (kind: 'articles' | 'portfolio', item: ContentItem) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const HomeView: React.FC<HomeViewProps> = ({
  siteSettings,
  articles,
  theme,
  neonTheme,
  fontPreset,
  onToggleTheme,
  onToggleNeonTheme,
  onSelectFontPreset,
  onNavigatePage,
  onJump,
  onOpenAdmin,
  onOpenDetail,
}) => {
  const [sliderLevel, setSliderLevel] = useState(72);
  const [fontPickerOpen, setFontPickerOpen] = useState(false);
  const fontPickerRef = useRef<HTMLDivElement | null>(null);
  const heroMainRef = useRef<HTMLElement | null>(null);
  const topCardRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const reservedColRef = useRef<HTMLDivElement | null>(null);
  const [heroMetrics, setHeroMetrics] = useState<{
    centerX: number;
    topCardTop: number;
    colWidth: number;
    pillBottom?: number;
  }>({
    centerX: 413,
    topCardTop: 33,
    colWidth: HERO_STAGE_REFERENCE.WIDTH,
    pillBottom: 96,
  });

  useEffect(() => {
    const measure = () => {
      const mainEl = heroMainRef.current;
      const topCardEl = topCardRef.current;
      const colEl = reservedColRef.current;
      if (!mainEl || !topCardEl || !colEl) return;

      const mainRect = mainEl.getBoundingClientRect();
      const topCardRect = topCardEl.getBoundingClientRect();
      const colRect = colEl.getBoundingClientRect();
      const pillRect = pillRef.current?.getBoundingClientRect();
      if (colRect.width <= 0) return;

      setHeroMetrics({
        centerX: colRect.left - mainRect.left + colRect.width / 2,
        topCardTop: topCardRect.top - mainRect.top,
        colWidth: colRect.width,
        pillBottom: pillRect ? pillRect.bottom - mainRect.top : undefined,
      });
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      if (heroMainRef.current) observer.observe(heroMainRef.current);
      if (topCardRef.current) observer.observe(topCardRef.current);
      if (pillRef.current) observer.observe(pillRef.current);
      if (reservedColRef.current) observer.observe(reservedColRef.current);
    }
    window.addEventListener('resize', measure);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [siteSettings.bioShort, siteSettings.fullName, siteSettings.subtitle]);

  useEffect(() => {
    if (!fontPickerOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (fontPickerRef.current && !fontPickerRef.current.contains(e.target as Node)) {
        setFontPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFontPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fontPickerOpen]);

  const displayName = (siteSettings.fullName || 'PAK ARI SENSEI').trim().toUpperCase();
  const igUrl = normalizeLink(siteSettings.socials?.instagram) || 'https://instagram.com/arhykbs';
  const fbUrl = normalizeLink(siteSettings.socials?.facebook) || 'https://facebook.com';
  const photos = siteSettings.photos || {
    hero: '',
    avatar: '',
    writerCard: '',
    gallery1: '',
    gallery2: '',
    aboutPhoto: '',
  };
  const heroTransform = clampHeroTransform(
    siteSettings.heroTransform?.scale,
    siteSettings.heroTransform?.offsetY,
    siteSettings.heroTransform?.offsetX,
    siteSettings.heroTransform?.locked
  );
  const stageLayout = computeHeroStageLayout(heroMetrics, heroTransform);

  const latestArticles = articles.filter((a) => a.published).slice(0, 5);

  const quickTiles: Array<{
    page: PageName;
    badge: string;
    title: string;
    desc: string;
    extraClass?: string;
  }> = [
    {
      page: 'about',
      badge: '01 · PROFIL',
      title: 'About Me ↗',
      desc: 'Biodata, karier & keahlian',
    },
    {
      page: 'writer',
      badge: '02 · LITERASI',
      title: 'Writer & Artikel ↗',
      desc: 'Tulisan PJOK & EduTech',
    },
    {
      page: 'design',
      badge: '03 · VISUAL',
      title: 'Design Showcase ↗',
      desc: 'Galeri karya & portofolio',
    },
    {
      page: 'learning',
      badge: '04 · EDUKASI',
      title: 'Pusat Belajar ↗',
      desc: 'Modul & perangkat guru',
    },
    {
      page: 'products',
      badge: '05 · DIGITAL',
      title: 'Karya & Produk ↗',
      desc: 'Template & asisten PJOK',
      extraClass: 'col-span-2 lg:col-span-1',
    },
  ];

  return (
    <div id="page-home" className="page-view active">
      <main
        id="home"
        ref={heroMainRef}
        className="hero-outer rounded-[32px] sm:rounded-[40px] lg:rounded-[48px] p-2.5 sm:p-4 lg:p-8"
      >
        {/* BAGIAN 1: KARTU HEADER ATAS (NOTCH PORTOFOLIO + AVATAR + JUDUL BESAR) */}
        <motion.section
          ref={topCardRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="top-solid-card rounded-[26px] sm:rounded-[32px] lg:rounded-[38px] p-3 sm:p-5 lg:p-7 relative z-10 min-h-[195px] sm:min-h-[245px] lg:min-h-[285px] flex flex-col justify-between"
        >
          {/* Top Notch Row */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mb-2.5 sm:mb-4">
            <div></div>
            <div
              ref={pillRef}
              className="portfolio-notch-pill justify-self-center px-4 sm:px-12 py-1.5 sm:py-2 rounded-full text-[9px] sm:text-xs font-extrabold"
            >
              PORTOFOLIO
            </div>
            <div className="justify-self-end flex items-center gap-1 sm:gap-2 pr-1" aria-hidden="true">
              <span className="window-dot !w-2.5 !h-2.5 sm:!w-3.5 sm:!h-3.5"></span>
              <span className="window-dot !w-2.5 !h-2.5 sm:!w-3.5 sm:!h-3.5"></span>
              <span className="window-dot !w-2.5 !h-2.5 sm:!w-3.5 sm:!h-3.5"></span>
            </div>
          </div>

          {/* Inner Top Content: 3-Column Bento Header preserved on Mobile HP, Tablet & Desktop (Persis Gambar 2) */}
          <div className="grid grid-cols-[72px_92px_1fr] sm:grid-cols-[115px_165px_1fr] md:grid-cols-[135px_210px_1fr] lg:grid-cols-[155px_275px_1fr] gap-1.5 sm:gap-4 items-center">
            {/* SLOT 2: AVATAR BULAT KIRI ATAS */}
            <div className="flex flex-col items-center text-center">
              <div className="neon-avatar-ring w-12 h-12 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full p-1 sm:p-1.5 border border-sky-300/45 bg-sky-500/10 shadow-[0_0_0_4px_rgba(148,197,230,0.10)] sm:shadow-[0_0_0_6px_rgba(148,197,230,0.10)] relative transition-colors">
                <div
                  id="avatarSlot"
                  className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-sky-400/40 via-slate-700 to-slate-900 flex items-center justify-center font-extrabold text-xs sm:text-xl text-white"
                >
                  {photos.avatar ? (
                    <img
                      src={photos.avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: '50% 12%' }}
                    />
                  ) : (
                    'AS'
                  )}
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 mt-1.5 sm:mt-3 mb-1">
                <a
                  id="homeIgLink"
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-5 h-5 sm:w-7 sm:h-7 rounded-md sm:rounded-lg border flex items-center justify-center hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a
                  id="homeFbLink"
                  href={fbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-5 h-5 sm:w-7 sm:h-7 rounded-md sm:rounded-lg border flex items-center justify-center hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
              </div>
              <div id="homeBadgeName" className="text-[9px] sm:text-sm font-bold tracking-wide leading-tight truncate max-w-full">
                {siteSettings.brandAlias || 'Pak Ari Sensei'}
              </div>
              <div
                className="mt-0.5 sm:mt-1 flex flex-col items-center gap-0.5 text-[8px] sm:text-[10px]"
                style={{ color: 'var(--text-muted)' }}
              >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span>New Post</span>
              </div>
            </div>

            {/* Ruang Tengah untuk Kepala & Bahu Foto Utama (Aktif di Semua Perangkat termasuk HP) */}
            <div ref={reservedColRef} aria-hidden="true" className="block"></div>

            {/* Judul Besar & Bio Singkat Kanan */}
            <div className="text-left min-w-0 pl-1 sm:pl-2 md:pl-3">
              <h1
                id="homeHeadline"
                className="font-display headline-metallic text-[clamp(13px,3.85vw,16.5px)] sm:text-[22px] md:text-[28px] lg:text-[46px] xl:text-[54px] tracking-[0.02em] sm:tracking-[0.03em] leading-none uppercase whitespace-nowrap overflow-hidden text-ellipsis mb-1 sm:mb-2"
              >
                {displayName}
              </h1>
              <p id="homeSubtitle" className="text-[9.5px] sm:text-xs md:text-sm font-bold mb-0.5 sm:mb-1">
                {siteSettings.subtitle}
              </p>
              <p
                id="homeBioShort"
                className="text-[8.5px] sm:text-[11.5px] md:text-xs lg:text-[13px] leading-snug sm:leading-relaxed line-clamp-4 sm:line-clamp-none"
                style={{ color: 'var(--text-sub)' }}
              >
                {siteSettings.bioShort}
              </p>
            </div>
          </div>
        </motion.section>

        {/* SLOT 1: FOTO UTAMA (MENYATU DARI KARTU ATAS HINGGA TERTUTUP KARTU PENULIS / INTRODUCE MY SELF DI BAWAH) */}
        <div
          className="hero-portrait-layer"
          id="heroPortraitSlot"
          style={
            photos.hero
              ? {
                  left: `${stageLayout.left}px`,
                  top: `${stageLayout.top}px`,
                  width: `${stageLayout.stageWidth}px`,
                  height: `${stageLayout.stageHeight}px`,
                  transform: `translateX(-50%) scale(${stageLayout.stageScale})`,
                  transformOrigin: 'top center',
                }
              : {
                  left: `${stageLayout.left}px`,
                  top: `${stageLayout.top}px`,
                  width: `${Math.round(Math.max(84, heroMetrics.colWidth))}px`,
                  height: `${Math.round(stageLayout.stageHeight * stageLayout.stageScale)}px`,
                  transform: 'translateX(-50%)',
                  transformOrigin: 'top center',
                }
          }
        >
          {photos.hero ? (
            <img
              id="heroPortraitImg"
              src={photos.hero}
              alt="Foto Utama"
              style={{
                transform: stageLayout.imgTransform,
                transformOrigin: 'bottom center',
                maskImage:
                  stageLayout.stageScale < 0.7
                    ? 'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.78) 93%, rgba(0, 0, 0, 0.34) 97%, transparent 100%)'
                    : undefined,
                WebkitMaskImage:
                  stageLayout.stageScale < 0.7
                    ? 'linear-gradient(to bottom, #000 0%, #000 89%, rgba(0, 0, 0, 0.78) 93%, rgba(0, 0, 0, 0.34) 97%, transparent 100%)'
                    : undefined,
              }}
            />
          ) : (
            <div className="w-full h-full max-w-[235px] rounded-t-[130px] rounded-b-3xl border border-sky-400/25 bg-gradient-to-b from-sky-900/35 via-slate-900/65 to-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-2.5 sm:p-4 lg:p-5 gap-1 sm:gap-2 pb-12 sm:pb-16">
              <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-xs sm:text-base font-extrabold text-sky-300 mb-0.5">
                AS
              </div>
              <div className="text-[8.5px] sm:text-xs font-extrabold tracking-[0.2em] opacity-85">
                ARI SENSEI
              </div>
              <p className="text-[7.5px] sm:text-[11px] leading-snug opacity-65 max-w-[155px]">
                Foto utama menyatu &amp; dikelola via CMS Admin.
              </p>
            </div>
          )}
        </div>

        {/* BAGIAN 2: AREA TENGAH & BAWAH (DOCK KIRI + WIDGET iOS + KARTU MENYATU + GALERI KANAN) */}
        <div className="relative z-20 mt-3 sm:mt-4 lg:mt-5 grid grid-cols-[36px_minmax(0,1fr)] sm:grid-cols-[44px_minmax(0,1fr)] lg:grid-cols-[68px_minmax(0,1fr)] xl:grid-cols-[74px_minmax(0,1fr)] gap-2 sm:gap-2.5 lg:gap-4 items-stretch">
          {/* KIRI: DOCK VERTIKAL + SLIDER TRANSLUCENT + FINGERPRINT */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="flex flex-col justify-between items-center gap-2.5 sm:gap-3 lg:gap-4 relative z-30"
          >
            <div className="flex items-center gap-1 lg:gap-1.5 relative" ref={fontPickerRef}>
              {/* Main Vertical Story Dock */}
              <div className="dock-shell w-9 sm:w-10 lg:w-12 py-2 sm:py-2.5 lg:py-3 rounded-full flex flex-col items-center gap-1 sm:gap-1.5 lg:gap-2">
                <button
                  type="button"
                  id="fontSwitcherBtn"
                  onClick={() => setFontPickerOpen((prev) => !prev)}
                  title="Pilih Model Tulisan (Font)"
                  aria-label="Pilih Model Tulisan"
                  aria-expanded={fontPickerOpen}
                  aria-controls="fontPickerPopover"
                  className={`w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm transition cursor-pointer ${
                    fontPickerOpen
                      ? 'bg-sky-500/25 text-sky-400 ring-1 ring-sky-400/50'
                      : 'hover:bg-sky-500/20'
                  }`}
                  style={{
                    fontFamily:
                      FONT_PRESET_OPTIONS.find((f) => f.id === fontPreset)?.previewFont,
                  }}
                >
                  Aa
                </button>
                <button
                  type="button"
                  onClick={() => onJump('writer')}
                  title="Artikel"
                  aria-label="Artikel"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[19px] sm:h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('design')}
                  title="Desain & Portofolio"
                  aria-label="Desain & Portofolio"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="4" />
                    <line x1="12" y1="3" x2="12" y2="21" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('learning')}
                  title="Pusat Belajar"
                  aria-label="Pusat Belajar"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('products')}
                  title="Karya Digital"
                  aria-label="Karya Digital"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('design')}
                  title="Galeri Karya"
                  aria-label="Galeri Karya"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('contact')}
                  title="Kontak"
                  aria-label="Kontak"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => onJump('home')}
                  title="Ke Atas"
                  aria-label="Ke Atas"
                  className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl hover:bg-sky-500/20 flex items-center justify-center transition"
                >
                  <svg
                    className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </button>
              </div>

              {/* Aksen Slider Vertikal Interaktif seperti di Referensi Gambar 2 */}
              <div className="hidden lg:flex flex-col items-center gap-1.5">
                <span className="text-[9px] font-bold opacity-70">{sliderLevel}%</span>
                <button
                  type="button"
                  onClick={() => setSliderLevel((prev) => (prev >= 100 ? 45 : prev + 28 > 100 ? 100 : prev + 28))}
                  title="Sesuaikan Intensitas Visual"
                  aria-label="Slider Intensitas Visual"
                  className="w-3.5 h-32 rounded-full dock-shell p-0.5 flex flex-col justify-end overflow-hidden cursor-pointer"
                >
                  <div
                    className="neon-accent-bar w-full rounded-full bg-gradient-to-t from-sky-500/80 to-sky-300/45 transition-all duration-300"
                    style={{ height: `${sliderLevel}%` }}
                  ></div>
                </button>
              </div>

              {fontPickerOpen && (
                <div
                  id="fontPickerPopover"
                  role="menu"
                  aria-label="Pilihan Model Tulisan"
                  className="absolute left-11 sm:left-16 top-0 z-[90] w-56 rounded-2xl p-2 shadow-2xl border backdrop-blur-xl"
                  style={{
                    borderColor: 'var(--border-strong)',
                    background: 'var(--modal-bg)',
                  }}
                >
                  <div
                    className="px-2.5 pt-1 pb-1.5 text-[10px] font-extrabold tracking-[0.14em] uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Pilih Model Tulisan
                  </div>
                  <div className="flex flex-col gap-1">
                    {FONT_PRESET_OPTIONS.map((option) => {
                      const isSelected = fontPreset === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isSelected}
                          data-font-option={option.id}
                          onClick={() => {
                            onSelectFontPreset(option.id);
                            setFontPickerOpen(false);
                          }}
                          className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                            isSelected
                              ? 'bg-sky-500/20 border border-sky-400/45'
                              : 'border border-transparent hover:bg-sky-500/10'
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className="text-xs font-bold leading-tight truncate"
                              style={{
                                fontFamily: option.previewFont,
                                color: 'var(--text-main)',
                              }}
                            >
                              {option.label}
                            </div>
                            <div
                              className="text-[10px] leading-tight mt-0.5 truncate"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {option.desc}
                            </div>
                          </div>
                          <span
                            className="text-sm font-bold shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{
                              fontFamily: option.previewFont,
                              background: isSelected
                                ? 'var(--accent-neon-soft)'
                                : 'transparent',
                              color: isSelected
                                ? 'var(--accent-neon)'
                                : 'var(--text-sub)',
                            }}
                          >
                            Aa
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Fingerprint Button (Akses CMS Admin) */}
            <button
              type="button"
              onClick={() => onOpenAdmin('overview')}
              title="Login CMS Admin"
              aria-label="Login CMS Admin"
              className="dock-shell w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl flex items-center justify-center hover:border-sky-400 transition"
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              >
                <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                <path d="M2 12a10 10 0 0 1 18-6" />
                <path d="M2 16h.01" />
                <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
              </svg>
            </button>
          </motion.aside>

          {/* TENGAH & KANAN: WIDGET iOS + ASIDE KANAN RINGKAS (SEJAJAR ATAS) & KARTU MENYATU PENUH SAMPAI KANAN */}
          <div className="flex flex-col justify-between gap-3 sm:gap-4 min-w-0">
            {/* BARIS ATAS: STATUS BAR + CONTROL CENTER 2x2 + ASIDE KANAN (CUACA & DOCK 4 IKON) TANPA RUANG KOSONG DI BAWAH */}
            <div className="flex items-start justify-end gap-2 sm:gap-2.5 lg:gap-3 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-end gap-2.5 sm:gap-3 lg:gap-3.5 pt-0.5 relative z-25"
              >
              {/* Status Bar Pill */}
              <div className="top-solid-card inline-flex items-center gap-2.5 sm:gap-4 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full">
                <svg className="w-3 h-2.5 sm:w-4 sm:h-3.5" viewBox="0 0 18 14" fill="currentColor">
                  <rect x="0" y="9" width="3" height="5" rx="1" />
                  <rect x="5" y="6" width="3" height="8" rx="1" />
                  <rect x="10" y="3" width="3" height="11" rx="1" />
                  <rect x="15" y="0" width="3" height="14" rx="1" />
                </svg>
                <svg
                  className="w-3 h-2.5 sm:w-4 sm:h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                  <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                  <circle cx="12" cy="20" r="1" fill="currentColor" />
                </svg>
                <svg className="w-4 h-2.5 sm:w-6 sm:h-3.5" viewBox="0 0 28 14" fill="none">
                  <rect x="1" y="1" width="22" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="3.5" y="3.5" width="15" height="7" rx="1.2" fill="currentColor" />
                  <rect x="24.5" y="4.5" width="2.5" height="5" rx="1" fill="currentColor" />
                </svg>
              </div>

              {/* 2x2 Control Center */}
              <div className="w-full flex flex-col items-end gap-2 sm:gap-3 mt-1 sm:mt-2">
                <div className="flex items-center justify-end gap-2.5 sm:gap-4">
                  {/* 2x2 Control Center: Pengatur Lampu Neon Warna Website */}
                  <div className="control-box w-[86px] sm:w-[118px] p-2 sm:p-3 rounded-[20px] sm:rounded-[26px] grid grid-cols-2 gap-1.5 sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleNeonTheme('red')}
                      title="Lampu Neon Merah (Ubah Warna Website)"
                      aria-label="Lampu Neon Merah"
                      aria-pressed={neonTheme === 'red'}
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer ${
                        neonTheme === 'red'
                          ? 'bg-[#ff2a5f] text-white shadow-[0_0_20px_rgba(255,42,95,0.85)] ring-2 ring-[#ff7aa0]/70'
                          : 'bg-slate-900/80 text-rose-300 hover:text-rose-200 ring-1 ring-rose-400/35 hover:ring-rose-400/75'
                      }`}
                    >
                      <svg className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleNeonTheme('green')}
                      title="Lampu Neon Hijau (Ubah Warna Website)"
                      aria-label="Lampu Neon Hijau"
                      aria-pressed={neonTheme === 'green'}
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer ${
                        neonTheme === 'green'
                          ? 'bg-[#00e676] text-slate-950 shadow-[0_0_20px_rgba(0,230,118,0.85)] ring-2 ring-[#86ffc4]/80'
                          : 'bg-slate-900/80 text-emerald-300 hover:text-emerald-200 ring-1 ring-emerald-400/35 hover:ring-emerald-400/75'
                      }`}
                    >
                      <svg
                        className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="2" fill="currentColor" />
                        <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleNeonTheme('blue')}
                      title="Lampu Neon Biru (Ubah Warna Website)"
                      aria-label="Lampu Neon Biru"
                      aria-pressed={neonTheme === 'blue'}
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer ${
                        neonTheme === 'blue'
                          ? 'bg-[#00b8ff] text-white shadow-[0_0_20px_rgba(0,184,255,0.88)] ring-2 ring-[#7de0ff]/80'
                          : 'bg-slate-900/80 text-sky-300 hover:text-sky-200 ring-1 ring-sky-400/35 hover:ring-sky-400/75'
                      }`}
                    >
                      <svg
                        className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                        <line x1="2" y1="2" x2="22" y2="22" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleNeonTheme('yellow')}
                      title="Lampu Neon Kuning (Ubah Warna Website)"
                      aria-label="Lampu Neon Kuning"
                      aria-pressed={neonTheme === 'yellow'}
                      className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer ${
                        neonTheme === 'yellow'
                          ? 'bg-[#ffd60a] text-slate-950 shadow-[0_0_20px_rgba(255,214,10,0.88)] ring-2 ring-[#fff199]/85'
                          : 'bg-slate-900/80 text-amber-300 hover:text-amber-200 ring-1 ring-amber-400/35 hover:ring-amber-400/75'
                      }`}
                    >
                      <svg
                        className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

              {/* KANAN ATAS: WIDGET CUACA (TOMBOL TEMA) + DOCK 4 IKON RINGKAS (SEJAJAR CONTROL CENTER, TANPA RUANG KOSONG DI BAWAH) */}
              <motion.aside
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="hidden sm:flex flex-col items-center justify-start gap-1.5 lg:gap-2 pt-0.5 relative z-30 shrink-0"
              >
                <button
                  type="button"
                  id="themeToggleBtn"
                  onClick={onToggleTheme}
                  aria-label="Ganti Tema Gelap / Terang"
                  title="Klik untuk Ganti Tema Gelap / Terang"
                  className="weather-box flex w-[42px] h-[36px] lg:w-[50px] lg:h-[42px] rounded-xl lg:rounded-2xl items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition"
                >
                  {/* Ikon Mode Gelap: Awan & Bulan Sabit */}
                  <svg
                    id="weatherIconDark"
                    className={`${theme === 'light' ? 'hidden' : ''} w-[18px] h-[18px] lg:w-[22px] lg:h-[22px]`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18.2 3.2a3.3 3.3 0 0 0 3.1 4.4 3.3 3.3 0 1 1-3.1-4.4Z" />
                    <path d="M6.5 19.2h9.8a3.4 3.4 0 0 0 .5-6.76 4.8 4.8 0 0 0-9.35-1.14 3.8 3.8 0 0 0-.95 7.9Z" />
                  </svg>
                  {/* Ikon Mode Terang: Awan & Matahari */}
                  <svg
                    id="weatherIconLight"
                    className={`${theme !== 'light' ? 'hidden' : ''} w-[18px] h-[18px] lg:w-[22px] lg:h-[22px]`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="17.5" cy="7" r="2.4" />
                    <path d="M17.5 2.6v1M21.8 7h-1M20.5 4l-.7.7M14.5 4l.7.7" />
                    <path d="M6.5 19.2h9.8a3.4 3.4 0 0 0 .5-6.76 4.8 4.8 0 0 0-9.35-1.14 3.8 3.8 0 0 0-.95 7.9Z" />
                  </svg>
                </button>

                <div
                  className="w-[42px] lg:w-[48px] rounded-2xl overflow-hidden border shadow-2xl flex flex-col"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="right-dock-top py-1.5 lg:py-2 flex flex-col items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onJump('home')}
                      title="Beranda"
                      aria-label="Beranda"
                      className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg hover:bg-sky-500/20 flex items-center justify-center transition"
                    >
                      <svg className="w-3.5 h-3.5 lg:w-[15px] lg:h-[15px]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onJump('writer')}
                      title="Artikel"
                      aria-label="Artikel Kanan"
                      className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg hover:bg-sky-500/20 flex items-center justify-center transition"
                    >
                      <svg
                        className="w-3.5 h-3.5 lg:w-[15px] lg:h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                      </svg>
                    </button>
                  </div>
                  <div className="right-dock-bottom py-1.5 lg:py-2 flex flex-col items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onJump('products')}
                      title="Produk Digital"
                      aria-label="Produk Digital"
                      className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg hover:bg-black/15 flex items-center justify-center transition"
                    >
                      <svg
                        className="w-3.5 h-3.5 lg:w-[15px] lg:h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      >
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => onJump('contact')}
                      title="Kolaborasi"
                      aria-label="Kolaborasi"
                      className="w-6 h-6 lg:w-7 lg:h-7 rounded-lg hover:bg-black/15 flex items-center justify-center transition"
                    >
                      <svg className="w-3.5 h-3.5 lg:w-[15px] lg:h-[15px]" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.aside>
            </div>

            {/* BARIS BAWAH: KARTU MENYATU (PENULIS + INTRODUCE MY SELF) & KOLOM PHOTO KANAN (PENUH SAMPAI KANAN) */}
            <div className="writer-merged-shell grid grid-cols-[minmax(0,1fr)_64px] sm:grid-cols-[minmax(0,1fr)_104px] md:grid-cols-[minmax(0,1fr)_124px] lg:grid-cols-[minmax(0,1fr)_152px] xl:grid-cols-[minmax(0,1fr)_164px] gap-1.5 sm:gap-2.5 md:gap-3 lg:gap-4 items-end mt-1 sm:mt-2 min-w-0">
              {/* KARTU MENYATU PENULIS + INTRODUCE MY SELF YANG MENUTUPI BAGIAN BAWAH FOTO UTAMA */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="flex flex-col relative min-w-0"
              >
                {/* Baris Label Atas Menyatu: Pill PENULIS di kiri + Tab Bahu INTRODUCE MY SELF di kanan (Tanpa celah transparan) */}
                <div className="grid grid-cols-[68px_minmax(0,1fr)] sm:grid-cols-[108px_minmax(0,1fr)] md:grid-cols-[132px_minmax(0,1fr)] lg:grid-cols-[164px_minmax(0,1fr)] xl:grid-cols-[180px_minmax(0,1fr)] gap-1.5 sm:gap-2.5 lg:gap-3 items-end px-0.5 min-w-0">
                  <div className="pill-badge py-1.5 lg:py-2 px-1.5 sm:px-2.5 lg:px-5 rounded-full text-center text-[7px] sm:text-[8.5px] md:text-[9.5px] lg:text-[11px] font-extrabold shadow-lg mb-1.5 sm:mb-2 !tracking-[2px] !indent-[2px] lg:!tracking-[4px] lg:!indent-[4px] truncate">
                    PENULIS
                  </div>
                  <div className="introduce-header-tab rounded-t-[16px] sm:rounded-t-[20px] lg:rounded-t-[24px] px-2 sm:px-3 md:px-4 lg:px-5 pt-2 sm:pt-2.5 lg:pt-3 pb-1.5 sm:pb-2 -mb-[2px] relative z-10 min-w-0 overflow-hidden">
                    <h2 className="text-[9.5px] sm:text-xs md:text-sm lg:text-lg xl:text-xl font-extrabold tracking-wide lg:tracking-wider leading-tight uppercase">
                      INTRODUCE
                      <br />
                      MY SELF
                    </h2>
                  </div>
                </div>

                {/* Badan Kartu Menyatu (Solid Frosted Glass agar bagian bawah foto tertutup sempurna) */}
                <article
                  id="homeAboutCard"
                  className="writer-card-solid-glass rounded-[18px] sm:rounded-[22px] lg:rounded-[28px] rounded-tr-none p-2 sm:p-3 md:p-4 lg:p-5 grid grid-cols-[68px_minmax(0,1fr)] sm:grid-cols-[108px_minmax(0,1fr)] md:grid-cols-[132px_minmax(0,1fr)] lg:grid-cols-[164px_minmax(0,1fr)] xl:grid-cols-[180px_minmax(0,1fr)] gap-2 sm:gap-3 md:gap-4 lg:gap-5 items-center relative z-20 min-w-0"
                >
                  {/* SLOT 3: FOTO KARTU PENULIS */}
                  <div className="min-w-0">
                    <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 border border-white/20 flex items-center justify-center text-[8px] sm:text-[10px] tracking-widest text-sky-200">
                      <div
                        id="writerPhotoSlot"
                        className="w-full h-full flex flex-col items-center justify-center gap-1 p-1.5 text-center"
                      >
                        {photos.writerCard ? (
                          <img
                            src={photos.writerCard}
                            alt="Penulis"
                            className="w-full h-full object-cover"
                            style={{ objectPosition: '50% 15%' }}
                          />
                        ) : (
                          <span className="font-bold opacity-80">PENULIS</span>
                        )}
                      </div>
                    </div>
                    <div
                      className="flex justify-between items-center gap-0.5 text-[5.5px] sm:text-[6.5px] xl:text-[7.5px] tracking-normal xl:tracking-wider font-bold pt-1.5 sm:pt-2 px-0.5 overflow-hidden whitespace-nowrap"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span className="hidden xl:inline">SLO-MO</span>
                      <span>VIDEO</span>
                      <span className="text-amber-500">PHOTO</span>
                      <span>PORTRAIT</span>
                      <span className="hidden xl:inline">SQUARE</span>
                    </div>
                  </div>

                  {/* Teks Bio Introduce My Self */}
                  <div className="min-w-0">
                    <p
                      id="homeIntroBio"
                      className="text-[8.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[13px] leading-snug sm:leading-normal lg:leading-relaxed break-words"
                      style={{ color: 'var(--text-sub)' }}
                    >
                      {siteSettings.introBio}
                    </p>
                  </div>
                </article>
              </motion.div>

              {/* KANAN BAWAH: LABEL PHOTO + 2 SLOT FOTO GALERI VERTIKAL (PERSIS GAMBAR 2) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="flex flex-col min-w-0"
              >
                <div className="top-solid-card w-full py-1.5 lg:py-2 px-2 lg:px-4 rounded-full text-center text-[8px] sm:text-[8.5px] lg:text-[10px] font-extrabold tracking-[0.18em] lg:tracking-[0.22em] mb-1.5 sm:mb-2 lg:mb-2.5 truncate">
                  PHOTO
                </div>
                <div className="photo-stack-box rounded-[18px] sm:rounded-[22px] lg:rounded-[26px] p-1.5 sm:p-2 lg:p-2.5 grid grid-cols-1 gap-1.5 sm:gap-2 lg:gap-2.5">
                  {/* SLOT 4: GALERI 1 */}
                  <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 border border-white/20 flex items-center justify-center text-[7px] sm:text-[9px] tracking-widest text-sky-200">
                    <div
                      id="gallerySlot1"
                      className="w-full h-full flex flex-col items-center justify-center gap-0.5 text-center p-1"
                    >
                      {photos.gallery1 ? (
                        <img
                          src={photos.gallery1}
                          alt="Galeri 1"
                          className="w-full h-full object-cover"
                          style={{ objectPosition: '50% 15%' }}
                        />
                      ) : (
                        <span className="font-bold opacity-80">GALERI 1</span>
                      )}
                    </div>
                  </div>

                  {/* SLOT 5: GALERI 2 */}
                  <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 border border-white/20 flex items-center justify-center text-[7px] sm:text-[9px] tracking-widest text-sky-200">
                    <div
                      id="gallerySlot2"
                      className="w-full h-full flex flex-col items-center justify-center gap-0.5 text-center p-1"
                    >
                      {photos.gallery2 ? (
                        <img
                          src={photos.gallery2}
                          alt="Galeri 2"
                          className="w-full h-full object-cover"
                          style={{ objectPosition: '50% 20%' }}
                        />
                      ) : (
                        <span className="font-bold opacity-80">GALERI 2</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM TAGLINE BAR */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
          id="homeTagline"
          className="tagline-pill mt-4 sm:mt-6 mx-auto max-w-3xl py-2.5 sm:py-3.5 px-4 sm:px-6 rounded-full text-center text-[8.5px] sm:text-xs font-extrabold tracking-[0.22em] sm:tracking-[0.28em] relative z-30"
        >
          {siteSettings.tagline}
        </motion.div>

        {/* AKSEN DOCK BAWAH DENGAN 2 TITIK (PERSIS REFERENSI GAMBAR 2) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="mt-3 sm:mt-4 mx-auto max-w-4xl flex items-center justify-between px-5 sm:px-6 py-2 sm:py-2.5 rounded-full top-solid-card relative z-30 opacity-90"
          aria-hidden="true"
        >
          <span className="window-dot !w-2.5 !h-2.5 sm:!w-3.5 sm:!h-3.5"></span>
          <div className="neon-accent-bar w-24 sm:w-44 h-1.5 rounded-full bg-sky-400/30 transition-colors"></div>
          <span className="window-dot !w-2.5 !h-2.5 sm:!w-3.5 sm:!h-3.5"></span>
        </motion.div>
      </main>

      {/* ARTIKEL TERBARU DI BERANDA (MENGGANTIKAN 5 TOMBOL AKSES CEPAT) */}
      <section className="pt-8 sm:pt-10">
        <div
          className={`grid grid-cols-2 gap-3 ${
            latestArticles.length === 1
              ? 'lg:grid-cols-1'
              : latestArticles.length === 2
                ? 'lg:grid-cols-2'
                : latestArticles.length === 3
                  ? 'lg:grid-cols-3'
                  : latestArticles.length === 4
                    ? 'lg:grid-cols-4'
                    : 'lg:grid-cols-5'
          }`}
        >
          {latestArticles.length > 0
            ? latestArticles.map((article, idx) => {
                const isLastOdd =
                  idx === latestArticles.length - 1 &&
                  latestArticles.length % 2 === 1;
                const badgeLabel =
                  idx === 0
                    ? `TERBARU · ${(article.category || 'ARTIKEL').toUpperCase()}`
                    : `${String(idx + 1).padStart(2, '0')} · ${(article.category || 'ARTIKEL').toUpperCase()}`;
                return (
                  <motion.button
                    key={article.id}
                    type="button"
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.07,
                      ease: EASE_OUT_EXPO,
                    }}
                    onClick={() => onOpenDetail('articles', article)}
                    className={`tile-card rounded-2xl p-4 text-left group flex flex-col justify-between ${
                      isLastOdd ? 'col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div>
                      <div className="neon-accent-text text-[10px] font-bold tracking-widest text-sky-400 mb-1 font-grotesk truncate">
                        {badgeLabel}
                      </div>
                      <div className="text-sm font-extrabold group-hover:text-sky-400 transition font-grotesk line-clamp-2 leading-snug">
                        {article.title} ↗
                      </div>
                    </div>
                    <p
                      className="text-[11px] mt-1.5 line-clamp-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {article.summary || 'Baca artikel lengkap Ari Sensei.'}
                    </p>
                  </motion.button>
                );
              })
            : quickTiles.map((tile, idx) => (
                <motion.button
                  key={tile.page}
                  type="button"
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: EASE_OUT_EXPO,
                  }}
                  onClick={() => onNavigatePage(tile.page)}
                  className={`tile-card rounded-2xl p-4 text-left group ${tile.extraClass || ''}`}
                >
                  <div className="neon-accent-text text-[10px] font-bold tracking-widest text-sky-400 mb-1 font-grotesk">
                    {tile.badge}
                  </div>
                  <div className="text-sm font-extrabold group-hover:text-sky-400 transition font-grotesk">
                    {tile.title}
                  </div>
                  <p
                    className="text-[11px] mt-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {tile.desc}
                  </p>
                </motion.button>
              ))}
        </div>

        {/* SLOT ADSENSE BERANDA (DI BAWAH BENTO GRID UTAMA AGAR TIDAK MENGGANGGU TAMPILAN HERO) */}
        <AdSenseUnit
          adsense={siteSettings.adsense}
          slotType="header"
          onNavigatePage={onNavigatePage}
          className="mt-6"
        />
      </section>
    </div>
  );
};
