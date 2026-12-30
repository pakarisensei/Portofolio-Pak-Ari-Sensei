import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AdSenseUnit } from './AdSenseUnit';
import {
  ContentItem,
  DigitalWorkItem,
  PageName,
  SiteSettings,
  extractCategories,
  filterArticlesList,
  filterPortfolioList,
  getActiveSocialItems,
  getDigitalWorks,
  getPrimaryContactLink,
  normalizeLink,
  resolveSafeImageUrl,
} from '../utils/cmsLogic';

interface PublicPagesViewProps {
  activePage: PageName;
  siteSettings: SiteSettings;
  articles: ContentItem[];
  portfolio: ContentItem[];
  onNavigatePage: (page: PageName) => void;
  onJump: (target: PageName | 'contact') => void;
  onOpenDetail: (kind: 'articles' | 'portfolio', item: ContentItem) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PublicPagesView: React.FC<PublicPagesViewProps> = ({
  activePage,
  siteSettings,
  articles,
  portfolio,
  onNavigatePage,
  onJump,
  onOpenDetail,
}) => {
  const [articleSearch, setArticleSearch] = useState('');
  const [activeArticleCat, setActiveArticleCat] = useState('Semua');
  const [activePortfolioCat, setActivePortfolioCat] = useState('Semua');

  const socialItems = getActiveSocialItems(siteSettings);
  const primaryContact = getPrimaryContactLink(siteSettings.socials);
  const articleCategories = extractCategories(articles, true);
  const filteredArticles = filterArticlesList(articles, activeArticleCat, articleSearch, true);
  const leadArticle = filteredArticles.length > 0 ? filteredArticles[0] : null;

  const portfolioCategories = extractCategories(portfolio, true);
  const filteredPortfolio = filterPortfolioList(portfolio, activePortfolioCat, true);

  const digitalWorks = getDigitalWorks(siteSettings.digitalWorks);
  const gameWorks = digitalWorks.filter((w) => w.categoryKey === 'game_pjok');
  const productWorks = digitalWorks.filter(
    (w) => w.categoryKey === 'manajemen_pjok' || w.categoryKey === 'produk_lainnya'
  );
  const ruangMuridWorks = digitalWorks.filter((w) => w.categoryKey === 'ruang_murid');
  const designWorks = digitalWorks.filter((w) => w.categoryKey === 'karya_desain');
  const bundleWorks = digitalWorks.filter((w) => w.categoryKey === 'perangkat_ajar');
  const asistenWorks = bundleWorks.filter(
    (w) => w.id.startsWith('work-asisten-pjok-') || /asisten perangkat ajar/i.test(w.title)
  );
  const generatorWorks = bundleWorks.filter(
    (w) => !w.id.startsWith('work-asisten-pjok-') && !/asisten perangkat ajar/i.test(w.title)
  );

  const manajemenWork = digitalWorks.find((w) => w.id === 'work-manajemen-guru-pjok')
    || digitalWorks.find((w) => w.categoryKey === 'manajemen_pjok');
  const promptAiWork = digitalWorks.find((w) => w.id === 'work-prompt-ai-edukasi');
  const cmsLembagaWork = digitalWorks.find((w) => w.id === 'work-cms-lembaga');
  const designMainWork = designWorks[0];

  const getAccentBadgeCls = (accent: DigitalWorkItem['accent']) =>
    accent === 'emerald'
      ? 'bg-emerald-500/15 text-emerald-400'
      : accent === 'amber'
        ? 'bg-amber-500/15 text-amber-400'
        : accent === 'indigo'
          ? 'bg-indigo-500/15 text-indigo-300'
          : accent === 'rose'
            ? 'bg-rose-500/15 text-rose-300'
            : 'bg-sky-500/15 text-sky-400';

  const getAccentBtnCls = (accent: DigitalWorkItem['accent']) =>
    accent === 'emerald'
      ? 'bg-emerald-500/15 hover:bg-emerald-500 hover:text-white border-emerald-400/30'
      : accent === 'amber'
        ? 'bg-amber-500/15 hover:bg-amber-500 hover:text-white border-amber-400/30'
        : accent === 'indigo'
          ? 'bg-indigo-500/15 hover:bg-indigo-500 hover:text-white border-indigo-400/30'
          : accent === 'rose'
            ? 'bg-rose-500/15 hover:bg-rose-500 hover:text-white border-rose-400/30'
            : 'bg-sky-500/15 hover:bg-sky-500 hover:text-white border-sky-400/30';

  const handleImgFallback = (
    e: React.SyntheticEvent<HTMLImageElement, Event>,
    title: string,
    category: string,
    kind?: string
  ) => {
    const img = e.currentTarget;
    const fallback = resolveSafeImageUrl('', title, category, kind);
    if (img.src !== fallback) {
      img.src = fallback;
    }
  };

  return (
    <>
      {/* =========================================================
          HALAMAN 2: ABOUT (FOTO PROFIL + MEDSOS & LINK + KEAHLIAN)
          ========================================================= */}
      {activePage === 'about' && (
        <div id="page-about" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="hero-outer rounded-[34px] p-6 sm:p-10 mb-6"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
              {/* KOLOM KIRI: FOTO PROFIL & IDENTITAS SINGKAT */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-center text-center bento-glass rounded-3xl p-5"
              >
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-3xl p-1.5 border-2 border-sky-400/45 bg-sky-500/10 shadow-xl overflow-hidden mb-4">
                  <div
                    id="aboutPhotoSlot"
                    className="w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-sky-500/30 via-slate-800 to-slate-950 flex flex-col items-center justify-center text-sky-200 gap-1"
                  >
                    {siteSettings.photos?.aboutPhoto ? (
                      <img
                        src={siteSettings.photos.aboutPhoto}
                        alt="Foto Profil About"
                        onError={(e) => handleImgFallback(e, siteSettings.fullName, 'PROFIL ABOUT')}
                        className="w-full h-full object-cover"
                        style={{ objectPosition: '50% 15%' }}
                      />
                    ) : (
                      <>
                        <span className="text-4xl font-extrabold">AS</span>
                        <span className="text-[10px] tracking-widest opacity-70">ARI SENSEI</span>
                      </>
                    )}
                  </div>
                </div>

                <div id="aboutCardName" className="text-base font-extrabold tracking-wide">
                  {siteSettings.degreeName || siteSettings.fullName}
                </div>
                <div id="aboutCardAlias" className="text-xs font-semibold text-sky-400 mt-0.5 mb-4">
                  {`${siteSettings.handle || '@arhykbs'} · ${siteSettings.brandAlias || 'Ari Sensei'}`}
                </div>

                <div className="w-full grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigatePage('products')}
                    className="py-2 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500 hover:text-white border border-sky-400/30 text-[11px] font-bold transition cursor-pointer"
                  >
                    ✦ Karya Digital
                  </button>
                  <button
                    type="button"
                    onClick={() => onJump('contact')}
                    className="py-2 px-3 rounded-xl border text-[11px] font-bold hover:border-sky-400 transition cursor-pointer"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    ✉ Kolaborasi
                  </button>
                </div>
              </motion.div>

              {/* KOLOM KANAN: BIO LENGKAP + MEDSOS & LINK AKTIF + STATISTIK */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
              >
                <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold mb-3">
                  ABOUT · PROFIL LENGKAP &amp; KREDIBILITAS PENDIDIK
                </span>
                <h2
                  id="aboutHeadline"
                  className="font-display headline-metallic text-4xl sm:text-5xl lg:text-6xl uppercase leading-none mb-2"
                >
                  {(siteSettings.fullName || 'PAK ARI SENSEI').toUpperCase()}
                </h2>
                <p id="aboutRoleLine" className="text-xs sm:text-sm font-bold text-sky-400 mb-4">
                  {siteSettings.roleLine}
                </p>
                <p
                  id="aboutBioFull"
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: 'var(--text-sub)' }}
                >
                  {siteSettings.aboutBio}
                </p>

                {/* TAUTAN MEDSOS & LINK PENTING */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-extrabold tracking-[0.2em] uppercase text-sky-400">
                      Media Sosial &amp; Tautan Resmi
                    </h3>
                  </div>
                  <div id="aboutSocialGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {socialItems.map((item, idx) => (
                      <motion.a
                        key={item.key}
                        href={item.href}
                        target={item.isMail ? undefined : '_blank'}
                        rel={item.isMail ? undefined : 'noopener noreferrer'}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -3 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                        className="bento-glass rounded-2xl p-3.5 flex items-center gap-3 hover:border-sky-400 transition group"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center font-extrabold ${item.color} shrink-0 group-hover:scale-105 transition`}
                        >
                          {item.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-extrabold truncate group-hover:text-sky-400 transition">
                            {item.label}
                          </div>
                          <div className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>
                            {item.desc}
                          </div>
                        </div>
                        <span className="text-xs opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition">
                          ↗
                        </span>
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { title: 'PJOK', sub: 'Spesialisasi Guru' },
                    { title: 'Design', sub: 'Visual & Konten' },
                    { title: 'EduTech', sub: 'Inovasi Digital' },
                  ].map((stat, idx) => (
                    <motion.div
                      key={stat.title}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.07, ease: EASE_OUT_EXPO }}
                      className="bento-glass rounded-2xl px-2 py-3 sm:p-4 text-center min-w-0 overflow-hidden flex flex-col items-center justify-center"
                    >
                      <div className="text-[clamp(13px,3.6vw,24px)] font-extrabold text-sky-400 leading-tight whitespace-nowrap max-w-full">
                        {stat.title}
                      </div>
                      <div
                        className="text-[9.5px] sm:text-[11px] leading-snug mt-1 max-w-full"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {stat.sub}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* BAR FOKUS KEAHLIAN */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="bento-glass rounded-3xl p-6 mt-6"
            >
              <h3 className="text-xs font-extrabold tracking-[0.2em] uppercase text-sky-400 mb-4">
                Fokus Keahlian
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Pembelajaran &amp; Kurikulum PJOK</span>
                    <span>95%</span>
                  </div>
                  <div className="h-2 rounded-full bg-sky-500/15 overflow-hidden">
                    <div className="h-full w-[95%] rounded-full bg-sky-500"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Graphic Design &amp; Visual Branding</span>
                    <span>90%</span>
                  </div>
                  <div className="h-2 rounded-full bg-sky-500/15 overflow-hidden">
                    <div className="h-full w-[90%] rounded-full bg-sky-400"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Teknologi Pendidikan &amp; AI untuk Guru</span>
                    <span>92%</span>
                  </div>
                  <div className="h-2 rounded-full bg-sky-500/15 overflow-hidden">
                    <div className="h-full w-[92%] rounded-full bg-indigo-400"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Content Creation &amp; Penulisan Edukatif</span>
                    <span>88%</span>
                  </div>
                  <div className="h-2 rounded-full bg-sky-500/15 overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-emerald-400"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                role: 'PERAN 01',
                title: 'Guru PJOK Profesional',
                desc: 'Merancang pembelajaran olahraga yang aktif, inklusif, menyenangkan, dan selaras dengan Kurikulum Merdeka serta pendekatan Pembelajaran Mendalam.',
              },
              {
                role: 'PERAN 02',
                title: 'Kreator & Desainer Grafis',
                desc: 'Membuat poster edukasi, infografis olahraga, media presentasi interaktif, dan konten visual kreatif yang mudah dipahami lintas audiens.',
              },
              {
                role: 'PERAN 03',
                title: 'Pengembang Ekosistem Digital',
                desc: 'Membangun alat bantu, template administrasi, dan asisten digital untuk mempercepat kerja administratif para pendidik Indonesia.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="tile-card rounded-3xl p-6"
              >
                <div className="text-xs font-extrabold tracking-widest text-sky-400 mb-2">
                  {item.role}
                </div>
                <h3 className="font-grotesk text-base font-bold mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </section>
        </div>
      )}

      {/* =========================================================
          HALAMAN 3: WRITER (TAMPILAN MAJALAH / BLOG EDITORIAL + ADSENSE)
          ========================================================= */}
      {activePage === 'writer' && (
        <div id="page-writer" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="hero-outer rounded-[34px] p-6 sm:p-8 mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold mb-3">
                  WRITER · PORTAL LITERASI &amp; EDUKASI SEO
                </span>
                <h2 className="font-display headline-metallic text-4xl sm:text-5xl uppercase leading-none">
                  ARTIKEL &amp; CATATAN
                </h2>
                <p className="text-xs sm:text-sm mt-2 max-w-xl" style={{ color: 'var(--text-sub)' }}>
                  Kumpulan tulisan mendalam seputar pembelajaran PJOK, pemanfaatan AI untuk pendidik, desain media ajar, dan refleksi dunia pendidikan Indonesia.
                </p>
              </div>
              <div className="w-full md:w-72">
                <input
                  id="articleSearch"
                  type="search"
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                  placeholder="Cari judul atau topik artikel..."
                  aria-label="Cari judul artikel"
                  className="w-full px-4 py-2.5 rounded-full text-xs border outline-none focus:border-sky-400"
                  style={{
                    background: 'var(--input-bg)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-main)',
                  }}
                />
              </div>
            </div>
            <div id="articleCategoryPills" className="flex flex-wrap gap-2 mt-5">
              {articleCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveArticleCat(c)}
                  className={`article-cat-btn px-3.5 py-1.5 rounded-full text-[11px] font-bold transition border cursor-pointer ${
                    activeArticleCat === c
                      ? 'bg-sky-500 text-white border-sky-500'
                      : 'border-sky-400/25 hover:border-sky-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.section>

          <div id="featuredArticleSlot" className="mb-6">
            {leadArticle && (
              <motion.article
                key={leadArticle.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
                onClick={() => onOpenDetail('articles', leadArticle)}
                className="article-open-card cursor-pointer tile-card rounded-3xl p-6 sm:p-7 grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-5 items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-block px-3 py-1 rounded-full bg-sky-500/15 text-sky-400 text-[10px] font-extrabold tracking-widest uppercase">
                      ARTIKEL UTAMA · {leadArticle.category || 'Umum'}
                    </span>
                    <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                      ✦ SEO &amp; High-Value Content
                    </span>
                  </div>
                  <h3 className="font-grotesk text-xl sm:text-2xl font-extrabold leading-snug mb-2.5">
                    {leadArticle.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                    {leadArticle.summary || ''}
                  </p>
                  <div className="flex items-center gap-3 text-xs font-bold text-sky-400">
                    <span>Baca Artikel Lengkap →</span>
                    <span className="text-[11px] opacity-65 font-normal">
                      Oleh {siteSettings.degreeName || 'Ariansyah Imran, S.Pd., Gr.'}
                    </span>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden h-48 sm:h-52 bg-gradient-to-br from-sky-500/20 to-slate-900/60 border border-sky-400/25 flex items-center justify-center">
                  <img
                    src={resolveSafeImageUrl(
                      leadArticle.imageUrl,
                      leadArticle.title,
                      leadArticle.category
                    )}
                    alt={leadArticle.title}
                    onError={(e) =>
                      handleImgFallback(e, leadArticle.title, leadArticle.category)
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.article>
            )}
          </div>

          {/* UNIT IKLAN GOOGLE ADSENSE IN-FEED (TIDAK MENGGANGGU TAMPILAN) */}
          <div className="mb-6">
            <AdSenseUnit
              adsense={siteSettings.adsense}
              slotType="inArticle"
              onNavigatePage={onNavigatePage}
            />
          </div>

          <div id="articleCards" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((x, idx) => (
                <motion.article
                  key={x.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  onClick={() => onOpenDetail('articles', x)}
                  className="article-open-card cursor-pointer tile-card rounded-3xl overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div
                      className="h-44 overflow-hidden bg-slate-900/70 border-b relative"
                      style={{ borderColor: 'var(--border-soft)' }}
                    >
                      <img
                        src={resolveSafeImageUrl(x.imageUrl, x.title, x.category)}
                        alt={x.title}
                        onError={(e) => handleImgFallback(e, x.title, x.category)}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-sky-400/30 text-[9.5px] font-extrabold tracking-wider uppercase text-sky-300">
                        {x.category || 'Umum'}
                      </span>
                    </div>
                    <div className="p-5 pb-3">
                      <h3 className="font-grotesk text-base font-bold mb-2 leading-snug group-hover:text-sky-400 transition">
                        {x.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed line-clamp-3" style={{ color: 'var(--text-sub)' }}>
                        {x.summary || ''}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between text-[11px] font-bold text-sky-400">
                    <span>Baca Artikel →</span>
                    <span className="opacity-60 font-normal">
                      {Math.max(3, Math.round((x.body || '').split(/\s+/).length / 130))} mnt baca
                    </span>
                  </div>
                </motion.article>
              ))
            ) : (
              <p className="text-xs opacity-70">Tidak ada artikel yang cocok.</p>
            )}
          </div>

          {promptAiWork && (
            <section aria-labelledby="heading-writer-prompt-ai" className="mt-8">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="hero-outer rounded-[30px] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 border border-amber-400/25"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 text-[10px] font-extrabold tracking-widest uppercase">
                      {promptAiWork.badge}
                    </span>
                    <span className="text-[11px] font-bold opacity-75">{promptAiWork.categoryLabel}</span>
                  </div>
                  <h3 id="heading-writer-prompt-ai" className="font-grotesk text-lg sm:text-2xl font-extrabold mb-1.5">
                    {promptAiWork.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
                    {promptAiWork.description}
                  </p>
                </div>
                <a
                  href={normalizeLink(promptAiWork.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold tracking-wider transition"
                >
                  {promptAiWork.ctaLabel}
                </a>
              </motion.article>
            </section>
          )}
        </div>
      )}

      {/* =========================================================
          HALAMAN 4: DESIGN (TAMPILAN GALERI SHOWCASE & LIGHTBOX)
          ========================================================= */}
      {activePage === 'design' && (
        <div id="page-design" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="hero-outer rounded-[34px] p-6 sm:p-8 mb-6"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold mb-3">
                  DESIGN · VISUAL SHOWCASE
                </span>
                <h2 className="font-display headline-metallic text-4xl sm:text-5xl uppercase leading-none">
                  DESIGN &amp; PORTOFOLIO
                </h2>
                <p className="text-xs sm:text-sm mt-2 max-w-xl" style={{ color: 'var(--text-sub)' }}>
                  Eksplorasi karya desain grafis, identitas visual, antarmuka web edukasi, serta konten kreatif yang dikelola langsung melalui CMS Firebase.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJump('contact')}
                className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold tracking-wider transition w-max cursor-pointer"
              >
                KOLABORASI DESAIN ↗
              </button>
            </div>
            <div id="portfolioCategoryPills" className="flex flex-wrap gap-2 mt-5">
              {portfolioCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActivePortfolioCat(c)}
                  className={`portfolio-cat-btn px-3.5 py-1.5 rounded-full text-[11px] font-bold transition border cursor-pointer ${
                    activePortfolioCat === c
                      ? 'bg-sky-500 text-white border-sky-500'
                      : 'border-sky-400/25 hover:border-sky-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.section>

          {/* KARYA DESAIN TERBIT & KATALOG LYNK.ID */}
          {designWorks.length > 0 && (
            <section aria-labelledby="heading-karya-desain-lynk" className="mb-6 space-y-4">
              {designWorks.map((work, idx) => (
                <motion.article
                  key={work.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="tile-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-0 border border-amber-400/25"
                >
                  <div className="h-52 md:h-auto bg-slate-900/70 overflow-hidden border-b md:border-b-0 md:border-r border-amber-400/20">
                    <img
                      src={resolveSafeImageUrl('', work.title, work.badge, 'portfolio')}
                      alt={work.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2.5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase ${getAccentBadgeCls(work.accent)}`}>
                          {work.badge}
                        </span>
                        <span className="text-[11px] font-bold opacity-75">{work.categoryLabel}</span>
                      </div>
                      <h3 id={idx === 0 ? 'heading-karya-desain-lynk' : undefined} className="font-grotesk text-xl sm:text-2xl font-extrabold mb-2">
                        {work.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
                        {work.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={normalizeLink(work.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold tracking-wider transition"
                      >
                        {work.ctaLabel}
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </section>
          )}

          <div id="portfolioCards" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPortfolio.length > 0 ? (
              filteredPortfolio.map((x, idx) => (
                <motion.article
                  key={x.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  onClick={() => onOpenDetail('portfolio', x)}
                  className="portfolio-open-card cursor-pointer tile-card rounded-3xl overflow-hidden flex flex-col group"
                >
                  <div
                    className="h-44 bg-gradient-to-br from-sky-500/20 via-slate-800/60 to-slate-950/80 flex items-center justify-center overflow-hidden border-b relative"
                    style={{ borderColor: 'var(--border-soft)' }}
                  >
                    <img
                      src={resolveSafeImageUrl(x.imageUrl, x.title, x.category, 'portfolio')}
                      alt={x.title}
                      onError={(e) => handleImgFallback(e, x.title, x.category, 'portfolio')}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-bold tracking-widest uppercase text-sky-500 mb-1">
                        {x.category || 'Design'}
                      </div>
                      <h3 className="font-grotesk text-base font-bold mb-1.5 leading-snug group-hover:text-sky-400 transition">
                        {x.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed mb-3" style={{ color: 'var(--text-sub)' }}>
                        {x.summary || ''}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-sky-400">Lihat Detail Karya ↗</span>
                  </div>
                </motion.article>
              ))
            ) : (
              <p className="text-xs opacity-70">Belum ada karya portofolio.</p>
            )}
          </div>
        </div>
      )}

      {/* =========================================================
          HALAMAN 5: BELAJAR (TAMPILAN LEARNING HUB & JALUR MATERI)
          ========================================================= */}
      {activePage === 'learning' && (
        <div id="page-learning" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="hero-outer rounded-[34px] p-6 sm:p-8 mb-6"
          >
            <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold mb-3">
              PUSAT BELAJAR · EDUKASI
            </span>
            <h2 className="font-display headline-metallic text-4xl sm:text-5xl uppercase leading-none mb-2">
              RUANG BELAJAR GURU &amp; MURID
            </h2>
            <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-sub)' }}>
              Pilih jalur belajar yang Anda butuhkan — mulai dari materi praktik PJOK, penyusunan administrasi Kurikulum Merdeka, hingga tutorial teknologi pendidikan.
            </p>
          </motion.section>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="tile-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-2xl">
                    ⚽
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-sky-500/15 text-sky-400">
                    MODUL &amp; GAME PJOK
                  </span>
                </div>
                <h3 className="font-grotesk text-lg font-extrabold mb-2">Pembelajaran PJOK</h3>
                <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                  Materi, game edukasi interaktif, teknik dasar olahraga, dan karya resmi Ruang Murid Kemendikdasmen untuk SD, SMP, dan SMA.
                </p>
                <ul className="space-y-2 text-xs mb-4" style={{ color: 'var(--text-sub)' }}>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Kebugaran Jasmani Kelas XI (Game)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Ular Tangga PJOK 3D Interaktif
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-sky-400">✓</span> Petualangan Kebugaran (Ruang Murid)
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <a
                  href="https://murid.kemendikdasmen.go.id/sumber-belajar/sub-unit/f2d42a94-cbd0-49dd-a4e8-594f5d781e55/materi/petualangan-kebugaran-jasmani-c55e805c-e9fa-48c9-bc9b-10df6b9e2efa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500 hover:text-white border border-rose-400/30 text-xs font-bold transition"
                >
                  Buka Materi di Ruang Murid ↗
                </a>
                <button
                  type="button"
                  onClick={() => onNavigatePage('products')}
                  className="w-full py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500 hover:text-white border border-sky-400/30 text-xs font-bold transition cursor-pointer"
                >
                  Mainkan Game Edukasi PJOK →
                </button>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.13, ease: EASE_OUT_EXPO }}
              className="tile-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-2xl">
                    ▣
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400">
                    MANAJEMEN GURU PJOK
                  </span>
                </div>
                <h3 className="font-grotesk text-lg font-extrabold mb-2">Administrasi Guru</h3>
                <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                  Aplikasi web terpadu khusus guru PJOK untuk mengelola jadwal, presensi, penilaian, dan administrasi kelas harian tanpa beban berulang.
                </p>
                <ul className="space-y-2 text-xs mb-5" style={{ color: 'var(--text-sub)' }}>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Manajemen Kelas &amp; Presensi PJOK
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Rekap Asesmen &amp; Perkembangan Murid
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-emerald-400">✓</span> Aplikasi Web Manajemen Guru PJOK
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <a
                  href={normalizeLink(manajemenWork?.url || 'https://manajemen-guru-pjok.arisensei.workers.dev/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-white border border-emerald-400/30 text-xs font-bold transition"
                >
                  {manajemenWork?.ctaLabel || 'Buka Manajemen Guru PJOK ↗'}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('heading-learning-bundles')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="block w-full text-center py-2 rounded-xl border border-emerald-400/25 hover:border-emerald-400 text-[11px] font-bold transition cursor-pointer"
                >
                  Lihat Generator Modul Ajar (SD–SMA) ↓
                </button>
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.21, ease: EASE_OUT_EXPO }}
              className="tile-card rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-2xl">
                    ✦
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-400">
                    EDUTECH &amp; AI
                  </span>
                </div>
                <h3 className="font-grotesk text-lg font-extrabold mb-2">Teknologi Pendidikan</h3>
                <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                  Generator prompt AI edukasi, CMS lembaga sekolah, serta web tools gratis untuk meningkatkan kualitas pembelajaran digital.
                </p>
                <ul className="space-y-2 text-xs mb-5" style={{ color: 'var(--text-sub)' }}>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> Generator Prompt AI Edukasi
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> CMS Lembaga (Todilaling Digital Hub)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-indigo-400">✓</span> Website Portofolio &amp; CMS Guru
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <a
                  href={normalizeLink(promptAiWork?.url || 'https://sites.google.com/guru.smk.belajar.id/prompt-generator-edukasi-ari')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-white border border-amber-400/30 text-xs font-bold transition"
                >
                  {promptAiWork?.ctaLabel || 'Buka Generator Prompt AI ↗'}
                </a>
                <a
                  href={normalizeLink(cmsLembagaWork?.url || 'https://todilaling-digital-hub.vercel.app/')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2 rounded-xl border border-indigo-400/25 hover:border-indigo-400 text-[11px] font-bold transition"
                >
                  {cmsLembagaWork?.ctaLabel || 'Buka CMS Lembaga ↗'}
                </a>
              </div>
            </motion.article>
          </div>

          <section id="heading-learning-bundles" aria-labelledby="title-learning-bundles" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest uppercase text-sky-400">
                  GENERATOR MODUL AJAR TERPISAH PER JENJANG · LYNK.ID
                </span>
                <h3 id="title-learning-bundles" className="font-grotesk text-xl sm:text-2xl font-extrabold">
                  Generator Modul Ajar SD, SMP, dan SMA
                </h3>
              </div>
              <p className="text-xs max-w-md" style={{ color: 'var(--text-sub)' }}>
                Setiap jenjang memiliki tautan Generator Modul Ajar tersendiri (SD, SMP, dan SMA), terpisah dari aplikasi Manajemen Guru PJOK.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {generatorWorks.length > 0 ? generatorWorks.map((bundle, idx) => {
                const badgeCls = getAccentBadgeCls(bundle.accent);
                const btnCls = getAccentBtnCls(bundle.accent);
                const jenjangTag =
                  bundle.id === 'work-bundel-pjok-sd' || /\bSD\b/i.test(bundle.title)
                    ? 'SD'
                    : bundle.id === 'work-bundel-pjok-smp' || /\bSMP\b/i.test(bundle.title)
                      ? 'SMP'
                      : bundle.id === 'work-bundel-pjok-sma' || /\bSMA\b/i.test(bundle.title)
                        ? 'SMA'
                        : bundle.badge.split('·')[0].trim().slice(0, 8) || 'MODUL';

                return (
                  <motion.article
                    key={bundle.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                    className="tile-card rounded-3xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-grotesk text-sm font-black px-3 py-1 rounded-xl border border-white/15 bg-white/5">
                          {jenjangTag}
                        </span>
                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${badgeCls}`}>
                          {bundle.badge}
                        </span>
                      </div>
                      <h4 className="font-grotesk text-base font-extrabold mb-2">{bundle.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-sub)' }}>
                        {bundle.description}
                      </p>
                    </div>
                    <a
                      href={normalizeLink(bundle.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center py-2.5 px-4 rounded-xl border text-xs font-extrabold transition ${btnCls}`}
                    >
                      {bundle.ctaLabel}
                    </a>
                  </motion.article>
                );
              }) : (
                <p className="text-xs opacity-70 md:col-span-3">Belum ada tautan Generator Modul Ajar. Tambahkan melalui Admin CMS → Karya &amp; Link.</p>
              )}
            </div>
          </section>

          {asistenWorks.length > 0 && (
            <section id="heading-asisten-pjok" aria-labelledby="title-asisten-pjok" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold tracking-widest uppercase text-emerald-400">
                    PRODUK DIGITAL GURU PJOK · LYNK.ID
                  </span>
                  <h3 id="title-asisten-pjok" className="font-grotesk text-xl sm:text-2xl font-extrabold">
                    Asisten Perangkat Ajar Guru PJOK
                  </h3>
                </div>
                <p className="text-xs max-w-md" style={{ color: 'var(--text-sub)' }}>
                  Tersedia lengkap per jenjang (SD/MI, SMP/MTs, SMA/SMK/MA) maupun paket Bundling Lengkap hemat.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {asistenWorks.map((item, idx) => {
                  const badgeCls = getAccentBadgeCls(item.accent);
                  const btnCls = getAccentBtnCls(item.accent);
                  const tagIcon =
                    item.id === 'work-asisten-pjok-sd'
                      ? '🟢'
                      : item.id === 'work-asisten-pjok-smp'
                        ? '🔵'
                        : item.id === 'work-asisten-pjok-sma'
                          ? '🟣'
                          : '🏆';

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={{ y: -4 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                      className="tile-card rounded-3xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-xl" aria-hidden="true">{tagIcon}</span>
                          <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${badgeCls}`}>
                            {item.badge}
                          </span>
                        </div>
                        <h4 className="font-grotesk text-sm sm:text-base font-extrabold mb-2">{item.title}</h4>
                        <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                          {item.description}
                        </p>
                      </div>
                      <a
                        href={normalizeLink(item.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center py-2.5 px-3 rounded-xl border text-xs font-extrabold transition ${btnCls}`}
                      >
                        {item.ctaLabel}
                      </a>
                    </motion.article>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* =========================================================
          HALAMAN 6: KARYA (TAMPILAN ETALASE PRODUK DIGITAL)
          ========================================================= */}
      {activePage === 'products' && (
        <div id="page-products" className="page-view active space-y-8">
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="hero-outer rounded-[34px] p-6 sm:p-9"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 items-center">
              <div>
                <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold mb-3">
                  FLAGSHIP PRODUCT · ARI SENSEI
                </span>
                <h2 className="font-display headline-metallic text-4xl sm:text-5xl uppercase leading-none mb-3">
                  MANAJEMEN &amp; KARYA DIGITAL PJOK
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-sub)' }}>
                  Ekosistem aplikasi karya Ari Sensei: mulai dari platform Manajemen Guru PJOK, gim edukasi interaktif untuk murid, generator prompt AI pendidikan, CMS lembaga, hingga materi resmi di Ruang Murid Kemendikdasmen.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={normalizeLink(manajemenWork?.url || 'https://manajemen-guru-pjok.arisensei.workers.dev/')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold tracking-wider transition"
                  >
                    BUKA MANAJEMEN GURU PJOK ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigatePage('learning')}
                    className="px-5 py-2.5 rounded-full border text-xs font-bold tracking-wider transition cursor-pointer"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    PUSAT BELAJAR
                  </button>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="bento-glass rounded-3xl p-5 space-y-2.5 text-xs"
              >
                <div className="font-extrabold text-sky-400 tracking-wider uppercase">
                  KOLEKSI KARYA DIGITAL AKTIF:
                </div>
                <div className="flex items-center gap-2">
                  <span>🎮</span> {gameWorks.length} Game Edukasi PJOK Interaktif
                </div>
                <div className="flex items-center gap-2">
                  <span>⚡</span> {productWorks.length} Aplikasi Manajemen &amp; Produk Digital
                </div>
                <div className="flex items-center gap-2">
                  <span>📚</span> {generatorWorks.length} Generator Modul Ajar (SD–SMA)
                </div>
                <div className="flex items-center gap-2">
                  <span>🏆</span> {asistenWorks.length} Asisten Perangkat Ajar Guru PJOK
                </div>
                <div className="flex items-center gap-2">
                  <span>🏅</span> Terbit Resmi di Ruang Murid Kemendikdasmen
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* KATEGORI 1: GAME EDUKASI PJOK */}
          <section aria-labelledby="heading-game-pjok">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-widest uppercase text-sky-400">
                  PEMBELAJARAN INTERAKTIF
                </span>
                <h3 id="heading-game-pjok" className="font-grotesk text-xl sm:text-2xl font-extrabold">
                  Game Edukasi PJOK
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gameWorks.length > 0 ? gameWorks.map((work, idx) => (
                <motion.article
                  key={work.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                  className="tile-card rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-2xl">{idx % 2 === 0 ? '⚡' : '🎲'}</span>
                      <span
                        className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${getAccentBadgeCls(work.accent)}`}
                      >
                        {work.badge}
                      </span>
                    </div>
                    <h4 className="font-grotesk text-lg font-extrabold mb-2">{work.title}</h4>
                    <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-sub)' }}>
                      {work.description}
                    </p>
                  </div>
                  <a
                    href={normalizeLink(work.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center py-2.5 px-4 rounded-xl border text-xs font-bold transition ${getAccentBtnCls(work.accent)}`}
                  >
                    {work.ctaLabel}
                  </a>
                </motion.article>
              )) : (
                <p className="text-xs opacity-70 md:col-span-2">Belum ada Game Edukasi PJOK. Tambahkan melalui Admin CMS → Karya &amp; Link.</p>
              )}
            </div>
          </section>

          {/* KATEGORI 2: MANAJEMEN GURU PJOK & PRODUK LAINNYA */}
          <section aria-labelledby="heading-produk-digital">
            <div className="mb-4">
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-emerald-400">
                APLIKASI &amp; PLATFORM PRODUKTIVITAS
              </span>
              <h3 id="heading-produk-digital" className="font-grotesk text-xl sm:text-2xl font-extrabold">
                Manajemen Guru PJOK &amp; Produk Lainnya
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {productWorks.length > 0 ? productWorks.map((work, idx) => {
                const badgeCls = getAccentBadgeCls(work.accent);
                const btnCls = getAccentBtnCls(work.accent);
                const icon =
                  work.id === 'work-modul-ajar-pjok-netlify' || /modul ajar pjok/i.test(work.title)
                    ? '📘'
                    : work.categoryKey === 'manajemen_pjok'
                      ? '📋'
                      : work.id === 'work-prompt-ai-edukasi' || /prompt/i.test(work.title)
                        ? '✨'
                        : work.id === 'work-portal-pgri-pulau-sembilan' || /portal|pgri/i.test(work.title)
                          ? '🌐'
                          : '🏛️';

                return (
                  <motion.article
                    key={work.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -4 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_OUT_EXPO }}
                    className="tile-card rounded-3xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-2xl">{icon}</span>
                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${badgeCls}`}>
                          {work.badge}
                        </span>
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider opacity-65 mb-1">
                        {work.categoryLabel}
                      </div>
                      <h4 className="font-grotesk text-base font-extrabold mb-2">{work.title}</h4>
                      <p className="text-xs sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-sub)' }}>
                        {work.description}
                      </p>
                    </div>
                    <a
                      href={normalizeLink(work.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center py-2.5 px-4 rounded-xl border text-xs font-bold transition ${btnCls}`}
                    >
                      {work.ctaLabel}
                    </a>
                  </motion.article>
                );
              }) : (
                <p className="text-xs opacity-70 md:col-span-2">Belum ada produk digital pada kategori ini. Tambahkan melalui Admin CMS → Karya &amp; Link.</p>
              )}
            </div>
          </section>

          {/* KATEGORI 3: KARYA YANG TERBIT DI RUANG MURID */}
          {ruangMuridWorks.length > 0 && (
            <section aria-labelledby="heading-ruang-murid" className="space-y-4">
              {ruangMuridWorks.map((work, idx) => (
                <motion.article
                  key={work.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="hero-outer rounded-[30px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 border border-rose-400/25"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase ${getAccentBadgeCls(work.accent)}`}>
                        {work.badge}
                      </span>
                      <span className="text-[11px] font-bold opacity-75">{work.categoryLabel}</span>
                    </div>
                    <h3 id={idx === 0 ? 'heading-ruang-murid' : undefined} className="font-grotesk text-xl sm:text-2xl font-extrabold mb-2">
                      {work.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
                      {work.description}
                    </p>
                  </div>
                  <a
                    href={normalizeLink(work.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-400 text-white text-xs font-extrabold tracking-wider transition"
                  >
                    {work.ctaLabel}
                  </a>
                </motion.article>
              ))}
            </section>
          )}

          {/* LAYANAN & GENERATOR MODUL AJAR */}
          <section aria-labelledby="heading-layanan-tambahan">
            <div className="mb-4">
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-sky-400">
                GENERATOR MODUL AJAR &amp; KOLABORASI
              </span>
              <h3 id="heading-layanan-tambahan" className="font-grotesk text-lg sm:text-xl font-extrabold">
                Generator Modul Ajar &amp; Layanan Kemitraan
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              <motion.article
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: 0.03, ease: EASE_OUT_EXPO }}
                className="tile-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">🏆</span>
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400">
                      TERBARU
                    </span>
                  </div>
                  <h4 className="font-grotesk text-base font-extrabold mb-1.5">
                    Asisten Perangkat Ajar Guru PJOK
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                    Produk digital lengkap per jenjang maupun bundling hemat di Lynk.id Ari Sensei.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
                    Pilih Jenjang / Bundling:
                  </div>
                  <div className="space-y-2">
                    {asistenWorks.map((item) => (
                      <a
                        key={item.id}
                        href={normalizeLink(item.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center justify-center w-full py-2.5 px-3 rounded-xl border text-xs font-extrabold transition ${getAccentBtnCls(item.accent)}`}
                      >
                        {item.ctaLabel}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="tile-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">▣</span>
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-400">
                      POPULER
                    </span>
                  </div>
                  <h4 className="font-grotesk text-base font-extrabold mb-1.5">Generator Modul Ajar PJOK</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                    Tautan khusus Generator Modul Ajar siap pakai sesuai jenjang SD, SMP, dan SMA di Lynk.id.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-sky-300/80">
                    Pilih Link Khusus Jenjang (Lynk.id):
                  </div>
                  <div className="space-y-2">
                    {generatorWorks.map((bundle) => (
                      <a
                        key={bundle.id}
                        href={normalizeLink(bundle.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-full py-2.5 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500 hover:text-white border border-sky-400/30 text-xs font-extrabold transition"
                      >
                        {bundle.ctaLabel}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: 0.13, ease: EASE_OUT_EXPO }}
                className="tile-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">▤</span>
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400">
                      E-BOOK &amp; TEMPLATE
                    </span>
                  </div>
                  <h4 className="font-grotesk text-base font-extrabold mb-1.5">Karya Desain &amp; Game Pemanasan SD Fase A</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                    Game Pemanasan PJOK SD Fase A Kelas 1–2, template poster, serta media edukasi visual di Lynk.id Ari Sensei.
                  </p>
                </div>
                <a
                  href={normalizeLink(designMainWork?.url || 'https://lynk.id/arisensei/xg8ypq9y8ze6')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-white border border-amber-400/30 text-xs font-bold transition"
                >
                  {designMainWork?.ctaLabel || 'Buka Karya Desain di Lynk.id ↗'}
                </a>
              </motion.article>

              <motion.article
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: 0.21, ease: EASE_OUT_EXPO }}
                className="tile-card rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">✦</span>
                    <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400">
                      LAYANAN
                    </span>
                  </div>
                  <h4 className="font-grotesk text-base font-extrabold mb-1.5">Kolaborasi &amp; Pelatihan Guru</h4>
                  <p className="text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--text-sub)' }}>
                    Undang Ariansyah Imran untuk workshop desain grafis pendidikan, pemanfaatan AI, atau proyek digital sekolah.
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onJump('contact');
                  }}
                  className="inline-flex items-center justify-center py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-white border border-emerald-400/30 text-xs font-bold transition"
                >
                  Diskusi Kolaborasi ↗
                </a>
              </motion.article>
            </div>
          </section>
        </div>
      )}

      {/* =========================================================
          HALAMAN 7: PRIVACY POLICY (KEBIJAKAN PRIVASI WAJIB GOOGLE ADSENSE)
          ========================================================= */}
      {activePage === 'privacy' && (
        <div id="page-privacy" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="hero-outer rounded-[34px] p-6 sm:p-10 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold">
                GOOGLE ADSENSE COMPLIANCE · PRIVACY POLICY
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="px-4 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500 hover:text-white text-xs font-bold transition cursor-pointer"
              >
                ← Kembali ke Beranda
              </button>
            </div>
            <h2 className="font-display headline-metallic text-3xl sm:text-5xl uppercase leading-none">
              KEBIJAKAN PRIVASI (PRIVACY POLICY)
            </h2>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
              <p>
                Selamat datang di portal resmi <strong>{siteSettings.fullName} ({siteSettings.degreeName})</strong>. Privasi pengunjung sangat penting bagi kami. Dokumen Kebijakan Privasi ini menjelaskan jenis informasi pribadi yang diterima dan dikumpulkan oleh situs web ini serta bagaimana informasi tersebut digunakan sesuai standar kepatuhan <strong>Google AdSense</strong>.
              </p>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  1. Cookie Google AdSense &amp; DoubleClick DART Cookie
                </h3>
                <p>
                  • Google, sebagai vendor pihak ketiga, menggunakan cookie untuk menayangkan iklan di situs ini.<br />
                  • Penggunaan cookie DART oleh Google memungkinkan penayangan iklan kepada pengguna berdasarkan kunjungan mereka ke situs edukasi ini dan situs lainnya di Internet.<br />
                  • Pengguna dapat membatalkan penggunaan cookie DART dengan mengunjungi Kebijakan Privasi jaringan iklan dan konten Google di URL{' '}
                  <a
                    href="https://policies.google.com/technologies/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-400 underline"
                  >
                    https://policies.google.com/technologies/ads
                  </a>.
                </p>
              </div>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  2. File Log &amp; Analitik Pengunjung
                </h3>
                <p>
                  Seperti banyak situs web profesional lainnya, portal ini menggunakan file log standar yang mencatat alamat protokol internet (IP), jenis peramban, Penyedia Layanan Internet (ISP), stempel tanggal/waktu, dan halaman rujukan/keluar untuk menganalisis tren pembaca serta meningkatkan kualitas materi pembelajaran PJOK dan EduTech.
                </p>
              </div>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  3. Keamanan Data &amp; Otentikasi Firebase
                </h3>
                <p>
                  Seluruh konten artikel, portofolio, dan konfigurasi situs disimpan secara aman menggunakan layanan <strong>Google Firebase Firestore</strong> dengan enkripsi standar industri. Otentikasi pengelolaan konten hanya dapat diakses oleh administrator resmi yang terverifikasi.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      )}

      {/* =========================================================
          HALAMAN 8: TERMS OF SERVICE (KETENTUAN LAYANAN)
          ========================================================= */}
      {activePage === 'terms' && (
        <div id="page-terms" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="hero-outer rounded-[34px] p-6 sm:p-10 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold">
                LEGAL &amp; EDITORIAL · TERMS OF SERVICE
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="px-4 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500 hover:text-white text-xs font-bold transition cursor-pointer"
              >
                ← Kembali ke Beranda
              </button>
            </div>
            <h2 className="font-display headline-metallic text-3xl sm:text-5xl uppercase leading-none">
              KETENTUAN LAYANAN (TERMS OF SERVICE)
            </h2>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
              <p>
                Dengan mengakses dan menggunakan portal ekosistem digital <strong>{siteSettings.fullName}</strong>, Anda menyetujui untuk mematuhi Ketentuan Layanan berikut:
              </p>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  1. Hak Kekayaan Intelektual &amp; Lisensi Edukasi
                </h3>
                <p>
                  Seluruh artikel pembelajaran PJOK, panduan teknologi pendidikan, desain infografis, dan template perangkat ajar yang dipublikasikan di situs ini adalah karya orisinal <strong>{siteSettings.degreeName}</strong>. Pengunjung diperbolehkan mengutip materi untuk keperluan pendidikan non-komersial dengan menyertakan atribusi sumber tautan aktif.
                </p>
              </div>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  2. Etika Penggunaan &amp; Larangan Penyalahgunaan
                </h3>
                <p>
                  Pengunjung dilarang keras menduplikasi situs secara massal (scraping), melakukan klik tidak sah pada tayangan iklan Google AdSense, atau menyebarkan ulang produk digital berbayar tanpa izin tertulis dari pemilik situs.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      )}

      {/* =========================================================
          HALAMAN 9: DISCLAIMER (SANGGAHAN & PEDOMAN EDITORIAL)
          ========================================================= */}
      {activePage === 'disclaimer' && (
        <div id="page-disclaimer" className="page-view active">
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="hero-outer rounded-[34px] p-6 sm:p-10 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="pill-badge inline-block px-4 py-1.5 rounded-full text-[10px] font-extrabold">
                TRANSPARANSI PUBLIKASI · DISCLAIMER
              </span>
              <button
                type="button"
                onClick={() => onNavigatePage('home')}
                className="px-4 py-1.5 rounded-full bg-sky-500/15 hover:bg-sky-500 hover:text-white text-xs font-bold transition cursor-pointer"
              >
                ← Kembali ke Beranda
              </button>
            </div>
            <h2 className="font-display headline-metallic text-3xl sm:text-5xl uppercase leading-none">
              SANGGAHAN &amp; PEDOMAN EDITORIAL (DISCLAIMER)
            </h2>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-sub)' }}>
              <p>
                Seluruh informasi, modul olahraga, dan tutorial teknologi pendidikan di situs <strong>{siteSettings.fullName}</strong> diterbitkan dengan itikad baik untuk tujuan edukasi umum dan pengembangan profesionalisme guru.
              </p>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  1. Keamanan Praktik Olahraga &amp; Kurikulum
                </h3>
                <p>
                  Setiap aktivitas fisik dan permainan PJOK yang dicontohkan dalam artikel harus disesuaikan dengan usia, kondisi kesehatan murid, serta standar keselamatan sarana olahraga di sekolah masing-masing.
                </p>
              </div>
              <div className="bento-glass rounded-2xl p-5 space-y-2">
                <h3 className="font-grotesk text-base font-bold text-sky-400">
                  2. Transparansi Iklan &amp; Tautan Eksternal
                </h3>
                <p>
                  Situs ini menayangkan iklan resmi dari jaringan <strong>Google AdSense</strong> serta tautan menuju platform edukasi pihak ketiga. Kami selalu berkomitmen menjaga kualitas konten agar memberikan nilai manfaat tertinggi bagi pembaca dan mitra pengiklan.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      )}

      {/* UNIT IKLAN GOOGLE ADSENSE MULTIPLEX SEBELUM FOOTER */}
      <div className="pt-10">
        <AdSenseUnit
          adsense={siteSettings.adsense}
          slotType="footer"
          onNavigatePage={onNavigatePage}
        />
      </div>

      {/* CONTACT (GLOBAL FOOTER SECTION) */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="pt-10 scroll-mt-24"
      >
        <div className="flex items-center gap-4 mb-5">
          <h2 className="font-grotesk text-lg sm:text-xl font-extrabold tracking-[0.2em]">
            LET&apos;S CONNECT
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-sky-400/40 to-transparent"></div>
        </div>
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.25 }}
          className="tile-card rounded-3xl p-6 flex flex-col gap-5"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-grotesk text-base sm:text-lg font-bold mb-1">
                Terhubung dan berkolaborasi
              </h3>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-sub)' }}>
                Untuk kolaborasi pendidikan PJOK, desain grafis, pelatihan guru, dan pengembangan karya digital bersama Ariansyah Imran (Ari Sensei).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                id="contactCoffeeBtn"
                href="https://sociabuzz.com/arisensei"
                target="_blank"
                rel="noopener noreferrer"
                data-external-direct="true"
                className="px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold tracking-wider transition whitespace-nowrap shadow-sm"
              >
                ☕ TRAKTIR KOPI ↗
              </a>
              <a
                id="contactPrimaryBtn"
                href={primaryContact}
                target={primaryContact.startsWith('mailto:') ? undefined : '_blank'}
                rel={primaryContact.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="px-5 py-2.5 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold tracking-wider transition whitespace-nowrap"
              >
                HUBUNGI ARI SENSEI ↗
              </a>
            </div>
          </div>
          <div
            id="footerSocialLinks"
            className="flex flex-wrap gap-2 pt-3 border-t"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            {socialItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.isMail ? undefined : '_blank'}
                rel={item.isMail ? undefined : 'noopener noreferrer'}
                className="px-3.5 py-1.5 rounded-full text-[11px] font-bold border hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {item.icon} {item.label} ↗
              </a>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
        className="pt-10 pb-4 flex flex-col items-center gap-3 text-center"
        style={{ color: 'var(--text-muted)' }}
      >
        {/* LINK KEBIJAKAN WAJIB GOOGLE ADSENSE */}
        <div
          id="adsenseFooterLinks"
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] font-semibold"
        >
          <button
            type="button"
            onClick={() => onNavigatePage('about')}
            className="hover:text-sky-400 transition cursor-pointer"
          >
            Tentang Penulis (About)
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigatePage('privacy')}
            className="hover:text-sky-400 transition cursor-pointer"
          >
            Kebijakan Privasi (Privacy Policy)
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigatePage('terms')}
            className="hover:text-sky-400 transition cursor-pointer"
          >
            Ketentuan Layanan (Terms of Service)
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigatePage('disclaimer')}
            className="hover:text-sky-400 transition cursor-pointer"
          >
            Disclaimer
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onJump('contact')}
            className="hover:text-sky-400 transition cursor-pointer"
          >
            Kontak Resmi
          </button>
        </div>
        <div className="text-[11px] tracking-[0.2em]">
          © 2026 PAK ARI SENSEI (ARIANSYAH IMRAN, S.Pd., Gr.) · PERSONAL DIGITAL ECOSYSTEM
        </div>
      </motion.footer>
    </>
  );
};

