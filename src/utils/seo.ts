import { ContentItem, PageName, SiteSettings } from './cmsLogic';
import { stripHtmlToText } from './richText';

export const CANONICAL_ORIGIN = 'https://www.arisensei.web.id';
export const DEFAULT_OG_IMAGE = `${CANONICAL_ORIGIN}/pwa-512x512.png`;

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

const PAGE_META_COPY: Record<PageName, { title: string; description: string }> = {
  home: {
    title: 'ARI SENSEI — Edukasi PJOK, Pickleball & Ekosistem Digital Guru',
    description:
      'Portal pribadi Pak Ari Sensei (Ariansyah Imran, S.Pd., Gr.): artikel PJOK, panduan Pickleball, Kurikulum Merdeka, EduTech, desain edukasi, dan produk digital guru.',
  },
  about: {
    title: 'Tentang Pak Ari Sensei — Profil Pendidik PJOK & Kreator Digital',
    description:
      'Kenali profil, pengalaman, serta misi literasi pendidikan Ariansyah Imran, S.Pd., Gr. dalam mengintegrasikan PJOK, teknologi pendidikan, dan desain visual.',
  },
  writer: {
    title: 'Artikel PJOK, Pickleball & EduTech — Ari Sensei',
    description:
      'Baca kumpulan artikel praktis seputar Pendidikan PJOK, olahraga Pickleball, Kurikulum Merdeka, EduTech, dan desain media belajar karya Pak Ari Sensei.',
  },
  design: {
    title: 'Design Showcase & Portofolio Visual Edukasi — Ari Sensei',
    description:
      'Galeri karya desain komunikasi visual, infografis edukasi, presentasi interaktif, dan portofolio kreatif Pak Ari Sensei untuk dunia pendidikan.',
  },
  learning: {
    title: 'Pusat Belajar Guru PJOK & Kurikulum Merdeka — Ari Sensei',
    description:
      'Jalur belajar terstruktur untuk pendidik: materi praktik PJOK, administrasi Kurikulum Merdeka, rubrik asesmen, dan pemanfaatan teknologi pendidikan.',
  },
  products: {
    title: 'Karya & Produk Digital Guru PJOK — Ari Sensei',
    description:
      'Koleksi aplikasi edukasi, template Kurikulum Merdeka, media pemanasan PJOK, serta asisten perangkat ajar digital karya Pak Ari Sensei.',
  },
  privacy: {
    title: 'Kebijakan Privasi — ARI SENSEI',
    description:
      'Informasi transparan mengenai pengelolaan privasi pengunjung, cookie, dan layanan iklan di portal resmi arisensei.web.id.',
  },
  terms: {
    title: 'Ketentuan Layanan — ARI SENSEI',
    description:
      'Ketentuan penggunaan konten edukasi, artikel, serta karya digital yang dipublikasikan pada portal resmi Pak Ari Sensei.',
  },
  disclaimer: {
    title: 'Disclaimer Edukasi & Keselamatan — ARI SENSEI',
    description:
      'Penafian terkait penyesuaian usia, kondisi kesehatan murid, serta standar keselamatan lapangan untuk setiap materi dan contoh aktivitas PJOK.',
  },
};

export function slugifyTitle(text: string): string {
  const normalized = (text || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  if (normalized.length <= 72) {
    return normalized || 'artikel';
  }
  const sliced = normalized.slice(0, 72);
  const lastDash = sliced.lastIndexOf('-');
  return (lastDash > 36 ? sliced.slice(0, lastDash) : sliced).replace(/-+$/, '') || 'artikel';
}

export function getArticleSlug(item: Pick<ContentItem, 'id' | 'title'>): string {
  const fromTitle = slugifyTitle(item.title);
  if (fromTitle && fromTitle !== 'artikel') return fromTitle;
  return slugifyTitle(item.id);
}

export function findArticleBySlug(
  articles: ContentItem[],
  rawSlug: string
): ContentItem | undefined {
  const target = (rawSlug || '').trim().toLowerCase();
  if (!target) return undefined;

  return (
    articles.find((item) => getArticleSlug(item) === target) ||
    articles.find((item) => item.id.toLowerCase() === target) ||
    articles.find((item) => slugifyTitle(item.id) === target)
  );
}

export function buildPageUrl(page: PageName, origin: string = CANONICAL_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  if (page === 'home') return `${cleanOrigin}/`;
  return `${cleanOrigin}/?page=${encodeURIComponent(page)}`;
}

export function buildArticleUrl(
  item: Pick<ContentItem, 'id' | 'title'>,
  origin: string = CANONICAL_ORIGIN
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const slug = getArticleSlug(item);
  return `${cleanOrigin}/?artikel=${encodeURIComponent(slug)}`;
}

function truncateDescription(text: string, maxLen = 158): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export function getPageSeoMeta(
  page: PageName,
  siteSettings: Pick<SiteSettings, 'degreeName' | 'fullName'>,
  article?: ContentItem
): PageSeoMeta {
  const authorName = siteSettings.degreeName || 'Ariansyah Imran, S.Pd., Gr.';

  if (article) {
    const canonicalUrl = buildArticleUrl(article, CANONICAL_ORIGIN);
    const shortTitle =
      article.title.length > 58 ? `${article.title.slice(0, 55).trim()}…` : article.title;
    const description = truncateDescription(
      stripHtmlToText(article.summary || article.body || PAGE_META_COPY.writer.description)
    );
    const ogImage =
      article.imageUrl && /^https?:\/\//i.test(article.imageUrl)
        ? article.imageUrl
        : DEFAULT_OG_IMAGE;

    return {
      title: `${shortTitle} | Ari Sensei`,
      description,
      canonicalUrl,
      ogType: 'article',
      ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description,
        articleSection: article.category || 'Edukasi',
        inLanguage: 'id-ID',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Person',
          name: authorName,
          url: `${CANONICAL_ORIGIN}/`,
        },
        publisher: {
          '@type': 'Person',
          name: authorName,
          url: `${CANONICAL_ORIGIN}/`,
        },
        image: ogImage,
      },
    };
  }

  const copy = PAGE_META_COPY[page] || PAGE_META_COPY.home;
  const canonicalUrl = buildPageUrl(page, CANONICAL_ORIGIN);

  return {
    title: copy.title,
    description: copy.description,
    canonicalUrl,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ARI SENSEI — Personal Digital Ecosystem',
      alternateName: authorName,
      url: `${CANONICAL_ORIGIN}/`,
      inLanguage: 'id-ID',
      description: copy.description,
      author: {
        '@type': 'Person',
        name: authorName,
        alternateName: siteSettings.fullName || 'Pak Ari Sensei',
        url: `${CANONICAL_ORIGIN}/`,
        jobTitle: 'Guru PJOK, Content Creator, Graphic Designer & Digital Educator',
      },
    },
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyDocumentSeoMeta(meta: PageSeoMeta): void {
  if (typeof document === 'undefined') return;
  document.title = meta.title;

  let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonicalUrl);

  upsertMetaTag('name', 'description', meta.description);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:url', meta.canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.ogImage);
  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.ogImage);

  let script = document.getElementById('dynamic-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(
  articles: ContentItem[],
  lastmod: string = new Date().toISOString().slice(0, 10)
): string {
  const staticPages: Array<{ page: PageName; priority: string; changefreq: string }> = [
    { page: 'home', priority: '1.0', changefreq: 'weekly' },
    { page: 'writer', priority: '0.9', changefreq: 'daily' },
    { page: 'learning', priority: '0.8', changefreq: 'weekly' },
    { page: 'products', priority: '0.8', changefreq: 'weekly' },
    { page: 'design', priority: '0.7', changefreq: 'monthly' },
    { page: 'about', priority: '0.7', changefreq: 'monthly' },
  ];

  const entries: Array<{ loc: string; priority: string; changefreq: string }> = staticPages.map(
    (entry) => ({
      loc: buildPageUrl(entry.page, CANONICAL_ORIGIN),
      priority: entry.priority,
      changefreq: entry.changefreq,
    })
  );

  const seenLocs = new Set(entries.map((e) => e.loc));
  for (const art of articles) {
    if (!art.published) continue;
    const loc = buildArticleUrl(art, CANONICAL_ORIGIN);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);
    entries.push({
      loc,
      priority: '0.8',
      changefreq: 'monthly',
    });
  }

  const urlsXml = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(lastmod)}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}
