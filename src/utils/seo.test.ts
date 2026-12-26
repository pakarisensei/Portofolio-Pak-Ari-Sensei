import assert from 'node:assert/strict';
import test from 'node:test';
import { ContentItem } from './cmsLogic';
import {
  buildArticleUrl,
  buildPageUrl,
  buildSitemapXml,
  findArticleBySlug,
  getArticleSlug,
  getPageSeoMeta,
  slugifyTitle,
} from './seo';

const SAMPLE_ARTICLES: ContentItem[] = [
  {
    id: 'art-1',
    title: 'Panduan Lengkap Pickleball untuk Pemula: Aturan & Skor!',
    category: 'Pickleball',
    summary: 'Panduan lengkap memahami aturan resmi, area kitchen, dan cara membaca skor pickleball.',
    imageUrl: '',
    body: 'Isi artikel pickleball.',
    published: true,
  },
  {
    id: 'art-2',
    title: 'Draf Rahasia Belum Terbit',
    category: 'Pendidikan PJOK',
    summary: 'Belum boleh masuk sitemap.',
    imageUrl: '',
    body: 'Isi draf.',
    published: false,
  },
];

test('slugifyTitle and getArticleSlug create clean Indonesian URL slugs', () => {
  assert.equal(
    slugifyTitle('Panduan Lengkap Pickleball untuk Pemula: Aturan & Skor!'),
    'panduan-lengkap-pickleball-untuk-pemula-aturan-skor'
  );
  assert.equal(
    getArticleSlug(SAMPLE_ARTICLES[0]),
    'panduan-lengkap-pickleball-untuk-pemula-aturan-skor'
  );
});

test('findArticleBySlug matches title slug and id fallback', () => {
  const bySlug = findArticleBySlug(
    SAMPLE_ARTICLES,
    'panduan-lengkap-pickleball-untuk-pemula-aturan-skor'
  );
  assert.equal(bySlug?.id, 'art-1');

  const byId = findArticleBySlug(SAMPLE_ARTICLES, 'art-1');
  assert.equal(byId?.id, 'art-1');

  assert.equal(findArticleBySlug(SAMPLE_ARTICLES, 'tidak-ada'), undefined);
});

test('buildPageUrl and buildArticleUrl use canonical origin cleanly', () => {
  assert.equal(buildPageUrl('home'), 'https://www.arisensei.web.id/');
  assert.equal(buildPageUrl('writer'), 'https://www.arisensei.web.id/?page=writer');
  assert.equal(
    buildArticleUrl(SAMPLE_ARTICLES[0]),
    'https://www.arisensei.web.id/?artikel=panduan-lengkap-pickleball-untuk-pemula-aturan-skor'
  );
});

test('getPageSeoMeta generates Article JSON-LD and proper canonical for individual article', () => {
  const meta = getPageSeoMeta(
    'writer',
    { degreeName: 'Ariansyah Imran, S.Pd., Gr.', fullName: 'PAK ARI SENSEI' },
    SAMPLE_ARTICLES[0]
  );
  assert.equal(meta.ogType, 'article');
  assert.equal(
    meta.canonicalUrl,
    'https://www.arisensei.web.id/?artikel=panduan-lengkap-pickleball-untuk-pemula-aturan-skor'
  );
  assert.equal(meta.jsonLd['@type'], 'Article');
  assert.equal(meta.jsonLd.headline, SAMPLE_ARTICLES[0].title);
});

test('buildSitemapXml includes published articles and excludes drafts', () => {
  const xml = buildSitemapXml(SAMPLE_ARTICLES, '2026-12-25');
  assert.ok(xml.includes('<loc>https://www.arisensei.web.id/</loc>'));
  assert.ok(xml.includes('<loc>https://www.arisensei.web.id/?page=writer</loc>'));
  assert.ok(
    xml.includes(
      '<loc>https://www.arisensei.web.id/?artikel=panduan-lengkap-pickleball-untuk-pemula-aturan-skor</loc>'
    )
  );
  assert.ok(!xml.includes('draf-rahasia-belum-terbit'));
  assert.ok(xml.includes('<lastmod>2026-12-25</lastmod>'));
});
