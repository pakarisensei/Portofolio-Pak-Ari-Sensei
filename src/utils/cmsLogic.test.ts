import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_ARTICLES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_PORTFOLIO,
  DEFAULT_RTDB_CONFIG,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_VAULT_ITEMS,
  DIGITAL_WORKS_CATALOG,
  DIGITAL_WORK_CATEGORIES,
  FONT_PRESET_OPTIONS,
  HERO_STAGE_REFERENCE,
  HERO_TRANSFORM_BOUNDS,
  MAX_DIGITAL_WORKS,
  NEON_THEME_OPTIONS,
  NEW_PJOK_CATALOG_IDS,
  buildFullBackupPayload,
  clampHeroTransform,
  computeHeroStageLayout,
  evaluateAdSenseReadiness,
  extractCategories,
  extractFirebaseAuthCode,
  filterArticlesList,
  filterPortfolioList,
  filterVaultItems,
  formatFileSize,
  formatFirebaseAuthError,
  getActiveSocialItems,
  getDigitalWorks,
  getEnabledMenuItems,
  getLinkHostLabel,
  getPrimaryContactLink,
  isEmbedBlockedHost,
  isValidFontPreset,
  isValidNeonTheme,
  mergeMissingCatalogWorks,
  moveDigitalWorkItem,
  moveMenuItem,
  normalizeLink,
  normalizeRtdbUrl,
  parseBackupPayload,
  removeContentItem,
  removeDigitalWorkItem,
  removeMenuItem,
  removeVaultItem,
  resolveSafeImageUrl,
  sanitizeVaultHref,
  shouldFallbackToRedirectAuth,
  shouldInterceptExternalLink,
  toggleNeonTheme,
  upsertContentItem,
  upsertDigitalWorkItem,
  upsertMenuItem,
  upsertVaultItem,
} from './cmsLogic';

test('normalizeLink, sanitizeVaultHref, and resolveSafeImageUrl reject unsafe protocols while preserving safe links', () => {
  assert.equal(normalizeLink(''), '');
  assert.equal(normalizeLink('instagram.com/arhykbs'), 'https://instagram.com/arhykbs');
  assert.equal(normalizeLink('https://lynk.id/arisensei'), 'https://lynk.id/arisensei');
  assert.equal(normalizeLink('mailto:ariansyahimran@gmail.com'), 'mailto:ariansyahimran@gmail.com');
  assert.equal(normalizeLink('javascript:alert(1)'), '');
  assert.equal(normalizeLink('vbscript:msgbox(1)'), '');
  assert.equal(normalizeLink('data:text/html,<script>alert(1)</script>'), '');

  assert.equal(sanitizeVaultHref('data:application/pdf;base64,AAAA'), 'data:application/pdf;base64,AAAA');
  assert.equal(sanitizeVaultHref('data:text/html,<script>'), '');
  assert.equal(sanitizeVaultHref('javascript:alert(1)'), '');
  assert.equal(sanitizeVaultHref('drive.google.com/file/d/123'), 'https://drive.google.com/file/d/123');

  const safeImgFallback = resolveSafeImageUrl('javascript:alert(1)', 'Judul', 'Kategori', 'portfolio');
  assert.ok(safeImgFallback.startsWith('data:image/svg+xml;utf8,'));
  assert.equal(normalizeRtdbUrl('javascript:alert(1)'), '');
  assert.equal(normalizeRtdbUrl('invalidhost'), '');
});

test('getActiveSocialItems returns non-empty social channels and flags email properly', () => {
  const items = getActiveSocialItems(DEFAULT_SITE_SETTINGS);
  assert.equal(items.length, 7);
  const mailItem = items.find((i) => i.key === 'email');
  assert.ok(mailItem);
  assert.equal(mailItem.isMail, true);
});

test('getPrimaryContactLink picks whatsapp first when available', () => {
  assert.equal(
    getPrimaryContactLink(DEFAULT_SITE_SETTINGS.socials),
    'https://wa.me/6281234567890'
  );
});

test('extractCategories and filterArticlesList filter by category and query', () => {
  const cats = extractCategories(DEFAULT_ARTICLES);
  assert.deepEqual(cats, ['Semua', 'Pendidikan PJOK', 'Teknologi Guru', 'Desain Grafis']);

  const byCat = filterArticlesList(DEFAULT_ARTICLES, 'Pendidikan PJOK', '');
  assert.equal(byCat.length, 1);
  assert.equal(byCat[0].id, 'demo-a1');

  const bySearch = filterArticlesList(DEFAULT_ARTICLES, 'Semua', 'Aplikasi AI Terbaik');
  assert.equal(bySearch.length, 1);
  assert.equal(bySearch[0].id, 'demo-a2');
});

test('filterPortfolioList filters portfolio items accurately', () => {
  const all = filterPortfolioList(DEFAULT_PORTFOLIO, 'Semua');
  assert.equal(all.length, 4);

  const webOnly = filterPortfolioList(DEFAULT_PORTFOLIO, 'Web & EduTech');
  assert.equal(webOnly.length, 1);
  assert.equal(webOnly[0].id, 'demo-p2');

  const designOnly = filterPortfolioList(DEFAULT_PORTFOLIO, 'Graphic Design');
  assert.equal(designOnly.length, 2);
});

test('upsertContentItem and removeContentItem create, update, and delete items with safe SVG thumbnail fallback', () => {
  const created = upsertContentItem(DEFAULT_ARTICLES, {
    title: 'Artikel Baru PJOK',
    category: 'Pendidikan PJOK',
    summary: 'Ringkasan singkat',
    imageUrl: '',
    body: 'Isi lengkap artikel',
    published: true,
  });
  assert.equal(created.length, 4);
  assert.equal(created[0].title, 'Artikel Baru PJOK');
  assert.ok(created[0].imageUrl.startsWith('data:image/svg+xml;utf8,'));

  const updated = upsertContentItem(
    created,
    {
      title: 'Artikel Baru PJOK (Revisi)',
      category: 'Pendidikan PJOK',
      summary: 'Ringkasan singkat',
      imageUrl: '',
      body: 'Isi lengkap artikel',
      published: false,
    },
    created[0].id
  );
  assert.equal(updated.length, 4);
  assert.equal(updated[0].title, 'Artikel Baru PJOK (Revisi)');
  assert.equal(updated[0].published, false);

  const afterRemove = removeContentItem(updated, created[0].id);
  assert.equal(afterRemove.length, 3);
});

test('menu bar helpers create, update, reorder, filter, and remove custom external/internal menu items', () => {
  const added = upsertMenuItem(DEFAULT_MENU_ITEMS, {
    label: 'Grafis & Link',
    type: 'link',
    url: 'lynk.id/arisensei',
    openInNewTab: true,
    enabled: true,
  });
  assert.equal(added.length, 7);
  const last = added[added.length - 1];
  assert.equal(last.label, 'GRAFIS & LINK');
  assert.equal(last.type, 'link');
  assert.equal(last.url, 'https://lynk.id/arisensei');
  assert.equal(last.openInNewTab, true);

  const movedUp = moveMenuItem(added, last.id, 'up');
  assert.equal(movedUp[movedUp.length - 2].id, last.id);

  const disabled = upsertMenuItem(
    movedUp,
    {
      label: 'GRAFIS & LINK',
      type: 'link',
      url: 'https://lynk.id/arisensei',
      openInNewTab: true,
      enabled: false,
    },
    last.id
  );
  assert.equal(getEnabledMenuItems(disabled).length, 6);

  const removed = removeMenuItem(disabled, last.id);
  assert.equal(removed.length, 6);
});

test('resolveSafeImageUrl and evaluateAdSenseReadiness guarantee 100% AdSense approval readiness and zero broken thumbnails', () => {
  const fallback = resolveSafeImageUrl('', 'Judul Artikel', 'EduTech');
  assert.ok(fallback.startsWith('data:image/svg+xml;utf8,'));

  const readiness = evaluateAdSenseReadiness(
    DEFAULT_SITE_SETTINGS,
    DEFAULT_ARTICLES,
    DEFAULT_PORTFOLIO
  );
  assert.equal(readiness.score, 100);
  assert.ok(readiness.checks.every((c) => c.passed));
});

test('normalizeRtdbUrl and formatFileSize format user RTDB URLs and byte sizes accurately', () => {
  assert.equal(
    normalizeRtdbUrl('https://portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app/'),
    'https://portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app'
  );
  assert.equal(
    normalizeRtdbUrl('portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app/.json'),
    'https://portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app'
  );
  assert.equal(DEFAULT_RTDB_CONFIG.databaseUrl, normalizeRtdbUrl(DEFAULT_RTDB_CONFIG.databaseUrl));
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(1572864), '1.50 MB');
});

test('vault helpers create, update, filter, and remove documents/photos, and backup helpers round-trip cleanly', () => {
  const created = upsertVaultItem(DEFAULT_VAULT_ITEMS, {
    title: 'SK Mengajar PJOK 2026',
    kind: 'document',
    category: 'Administrasi',
    fileName: 'sk-mengajar-2026.pdf',
    mimeType: 'application/pdf',
    sizeBytes: 42000,
    dataUrl: 'https://example.com/sk.pdf',
    notes: 'Dokumen penting sekolah',
  });
  assert.equal(created.length, 2);
  assert.equal(created[0].title, 'SK Mengajar PJOK 2026');

  const filteredDocs = filterVaultItems(created, 'document', 'SK Mengajar');
  assert.equal(filteredDocs.length, 1);

  const updated = upsertVaultItem(
    created,
    {
      title: 'SK Mengajar PJOK 2026 (Final)',
      kind: 'document',
      category: 'Administrasi',
      fileName: 'sk-mengajar-2026.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 42000,
      dataUrl: 'https://example.com/sk.pdf',
      notes: 'Sudah ditandatangani',
    },
    created[0].id
  );
  assert.equal(updated[0].title, 'SK Mengajar PJOK 2026 (Final)');

  const backup = buildFullBackupPayload({
    siteSettings: DEFAULT_SITE_SETTINGS,
    articles: DEFAULT_ARTICLES,
    portfolio: DEFAULT_PORTFOLIO,
    vaultItems: updated,
    source: 'rtdb-snapshot',
  });
  const parsed = parseBackupPayload(backup);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.vaultItems?.length, 2);
  assert.equal(parsed.articles?.length, DEFAULT_ARTICLES.length);

  const invalid = parseBackupPayload({ foo: 'bar' });
  assert.equal(invalid.valid, false);

  const afterRemove = removeVaultItem(updated, created[0].id);
  assert.equal(afterRemove.length, 1);
});

test('clampHeroTransform supports expanded scale up to 250%, offsetY, and horizontal offsetX', () => {
  assert.equal(HERO_TRANSFORM_BOUNDS.MAX_SCALE, 250);
  assert.equal(HERO_TRANSFORM_BOUNDS.MIN_OFFSET_Y, -280);
  assert.equal(HERO_TRANSFORM_BOUNDS.MIN_OFFSET_X, -180);
  assert.equal(HERO_TRANSFORM_BOUNDS.MAX_OFFSET_X, 180);
  assert.deepEqual(clampHeroTransform(215, -240), {
    scale: 215,
    offsetY: -240,
    offsetX: 0,
    locked: false,
  });
  assert.deepEqual(clampHeroTransform(400, -500, 300), {
    scale: 250,
    offsetY: -280,
    offsetX: 180,
    locked: false,
  });
  assert.deepEqual(clampHeroTransform(20, 300, -320), {
    scale: 70,
    offsetY: 180,
    offsetX: -180,
    locked: false,
  });
});

test('DIGITAL_WORKS_CATALOG contains all 16 digital, design, and bundle links normalized safely', () => {
  assert.equal(DIGITAL_WORKS_CATALOG.length, 16);
  const byCategory = {
    game_pjok: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'game_pjok'),
    manajemen_pjok: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'manajemen_pjok'),
    produk_lainnya: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'produk_lainnya'),
    ruang_murid: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'ruang_murid'),
    karya_desain: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'karya_desain'),
    perangkat_ajar: DIGITAL_WORKS_CATALOG.filter((w) => w.categoryKey === 'perangkat_ajar'),
  };
  assert.equal(byCategory.game_pjok.length, 2);
  assert.equal(byCategory.manajemen_pjok.length, 2);
  assert.ok(
    byCategory.manajemen_pjok.some(
      (item) => item.url === 'https://modulajarpjok.netlify.app/'
    )
  );
  assert.equal(byCategory.produk_lainnya.length, 3);
  assert.ok(
    byCategory.produk_lainnya.some(
      (item) => item.url === 'https://pgri-cabang-pulau-sembilan.vercel.app/'
    )
  );
  assert.equal(byCategory.ruang_murid.length, 1);
  assert.equal(byCategory.karya_desain.length, 1);
  assert.equal(byCategory.perangkat_ajar.length, 7);
  assert.equal(byCategory.karya_desain[0].url, 'https://lynk.id/arisensei/xg8ypq9y8ze6');
  assert.deepEqual(
    byCategory.perangkat_ajar.map((b) => b.url),
    [
      'https://lynk.id/arisensei/9rv9rxme12p1',
      'https://lynk.id/arisensei/er75r658j816',
      'https://lynk.id/arisensei/d4nr49g9e9m0',
      'https://lynk.id/arisensei/mkxo0ellq4e7',
      'https://lynk.id/arisensei/zex913z77jl6',
      'https://lynk.id/arisensei/3ge073qk1qxz',
      'https://lynk.id/arisensei/myx2qmlm0602',
    ]
  );
  assert.deepEqual(
    byCategory.perangkat_ajar.slice(0, 3).map((b) => b.title),
    [
      'Generator Modul Ajar SD',
      'Generator Modul Ajar SMP',
      'Generator Modul Ajar SMA',
    ]
  );
  DIGITAL_WORKS_CATALOG.forEach((item) => {
    const safe = normalizeLink(item.url);
    assert.ok(safe.startsWith('https://'), `Expected https link for ${item.id}`);
  });
});

test('mergeMissingCatalogWorks appends only absent catalog items without duplicating existing URLs or IDs', () => {
  const legacyItems = DIGITAL_WORKS_CATALOG.filter((w) => !NEW_PJOK_CATALOG_IDS.includes(w.id));
  assert.equal(legacyItems.length, 11);

  const firstMerge = mergeMissingCatalogWorks(legacyItems, NEW_PJOK_CATALOG_IDS);
  assert.equal(firstMerge.addedCount, 5);
  assert.equal(firstMerge.items.length, 16);

  const secondMerge = mergeMissingCatalogWorks(firstMerge.items, NEW_PJOK_CATALOG_IDS);
  assert.equal(secondMerge.addedCount, 0);
  assert.equal(secondMerge.items.length, 16);

  // Deduplicate by normalized URL even if ID differs
  const customIdCopy = [
    {
      ...DIGITAL_WORKS_CATALOG.find((w) => w.id === 'work-modul-ajar-pjok-netlify')!,
      id: 'custom-modul-ajar-id',
      url: 'https://modulajarpjok.netlify.app',
    },
  ];
  const deduped = mergeMissingCatalogWorks(customIdCopy, NEW_PJOK_CATALOG_IDS);
  assert.equal(deduped.addedCount, 4);
  assert.equal(deduped.items.length, 5);
});

test('isValidNeonTheme and toggleNeonTheme switch red, green, blue, yellow neon modes cleanly', () => {
  assert.equal(isValidNeonTheme('default'), true);
  assert.equal(isValidNeonTheme('red'), true);
  assert.equal(isValidNeonTheme('green'), true);
  assert.equal(isValidNeonTheme('blue'), true);
  assert.equal(isValidNeonTheme('yellow'), true);
  assert.equal(isValidNeonTheme('purple'), false);
  assert.equal(isValidNeonTheme(null), false);

  assert.equal(Object.keys(NEON_THEME_OPTIONS).length, 4);
  assert.equal(toggleNeonTheme('default', 'red'), 'red');
  assert.equal(toggleNeonTheme('red', 'green'), 'green');
  assert.equal(toggleNeonTheme('green', 'blue'), 'blue');
  assert.equal(toggleNeonTheme('blue', 'yellow'), 'yellow');
  assert.equal(toggleNeonTheme('yellow', 'yellow'), 'default');
});

test('in-app viewer helpers classify embeddable, blocked, and native links accurately', () => {
  const origin = 'http://localhost:3000';
  assert.equal(shouldInterceptExternalLink('https://gim-edukasi-pjok-kebugaran.vercel.app/', origin), true);
  assert.equal(shouldInterceptExternalLink('https://pgri-cabang-pulau-sembilan.vercel.app/', origin), true);
  assert.equal(shouldInterceptExternalLink('https://sites.google.com/guru.smk.belajar.id/prompt-generator-edukasi-ari', origin), true);
  assert.equal(shouldInterceptExternalLink('http://localhost:3000/#about', origin), false);
  assert.equal(shouldInterceptExternalLink('#contact', origin), false);
  assert.equal(shouldInterceptExternalLink('mailto:ariansyahimran@gmail.com', origin), false);
  assert.equal(shouldInterceptExternalLink('https://wa.me/6281234567890', origin), false);
  assert.equal(shouldInterceptExternalLink('javascript:alert(1)', origin), false);

  assert.equal(isEmbedBlockedHost('https://gim-edukasi-pjok-kebugaran.vercel.app/'), false);
  assert.equal(isEmbedBlockedHost('https://game-ular-tangga-pjok-3d-arisensei.vercel.app/'), false);
  assert.equal(isEmbedBlockedHost('https://manajemen-guru-pjok.arisensei.workers.dev/'), false);
  assert.equal(isEmbedBlockedHost('https://pgri-cabang-pulau-sembilan.vercel.app/'), false);

  assert.equal(isEmbedBlockedHost('https://sites.google.com/guru.smk.belajar.id/prompt-generator-edukasi-ari'), true);
  assert.equal(isEmbedBlockedHost('https://lynk.id/arisensei/xg8ypq9y8ze6'), true);
  assert.equal(isEmbedBlockedHost('https://murid.kemendikdasmen.go.id/sumber-belajar/x'), true);
  assert.equal(isEmbedBlockedHost('https://todilaling-digital-hub.vercel.app/'), true);

  assert.equal(getLinkHostLabel('https://www.instagram.com/arhykbs'), 'instagram.com');
  assert.equal(getLinkHostLabel('https://pgri-cabang-pulau-sembilan.vercel.app/'), 'pgri-cabang-pulau-sembilan.vercel.app');
});

test('digitalWorks CRUD helpers add, edit, reorder, delete, cap, and reject unsafe URLs', () => {
  assert.equal(DIGITAL_WORK_CATEGORIES.length, 6);
  const initial = getDigitalWorks();
  assert.equal(initial.length, 16);
  assert.deepEqual(getDigitalWorks([]), []);

  // Reject unsafe protocol or blank title
  const rejectedJs = upsertDigitalWorkItem(initial, {
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: 'Bad Link',
    badge: 'TEST',
    description: 'Should be ignored',
    url: 'javascript:alert(1)',
    ctaLabel: 'Open',
    accent: 'sky',
  });
  assert.equal(rejectedJs.length, 16);

  const rejectedBlank = upsertDigitalWorkItem(initial, {
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: '   ',
    badge: 'TEST',
    description: '',
    url: 'https://example.com',
    ctaLabel: 'Open',
    accent: 'sky',
  });
  assert.equal(rejectedBlank.length, 16);

  // Add valid work
  const added = upsertDigitalWorkItem(initial, {
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: 'Karya Baru Uji Coba',
    badge: 'app baru',
    description: 'Deskripsi singkat karya baru.',
    url: 'example.com/karya-baru',
    ctaLabel: 'Buka Karya ↗',
    accent: 'emerald',
  });
  assert.equal(added.length, 17);
  const created = added[added.length - 1];
  assert.equal(created.url, 'https://example.com/karya-baru');
  assert.equal(created.badge, 'APP BARU');

  // Edit existing work
  const edited = upsertDigitalWorkItem(
    added,
    {
      ...created,
      title: 'Karya Baru Revisi',
      accent: 'amber',
    },
    created.id
  );
  assert.equal(edited.length, 17);
  assert.equal(edited[16].title, 'Karya Baru Revisi');
  assert.equal(edited[16].accent, 'amber');

  // Move up
  const moved = moveDigitalWorkItem(edited, created.id, 'up');
  assert.equal(moved[15].id, created.id);

  // Delete
  const removed = removeDigitalWorkItem(moved, created.id);
  assert.equal(removed.length, 16);

  // Respect MAX_DIGITAL_WORKS cap on create
  const fullList = Array.from({ length: MAX_DIGITAL_WORKS }, (_, i) => ({
    ...initial[0],
    id: `work-cap-${i}`,
  }));
  const overCap = upsertDigitalWorkItem(fullList, {
    categoryKey: 'produk_lainnya',
    categoryLabel: 'Produk Lainnya',
    title: 'Overflow Item',
    badge: 'OVER',
    description: '',
    url: 'https://example.com/overflow',
    ctaLabel: 'Open',
    accent: 'sky',
  });
  assert.equal(overCap.length, MAX_DIGITAL_WORKS);
});

test('computeHeroStageLayout scales hero portrait proportionally across Laptop, Tablet, and Mobile', () => {
  const adminTransform = { scale: 155, offsetY: -180, offsetX: 12 };

  const laptop = computeHeroStageLayout(
    { centerX: 371, topCardTop: 33, colWidth: HERO_STAGE_REFERENCE.WIDTH, pillBottom: 96 },
    adminTransform
  );
  assert.equal(laptop.stageScale, 1);
  assert.equal(laptop.left, 371);
  assert.equal(laptop.top, 28);
  assert.equal(laptop.imgTransform, 'translate(12px, -180px) scale(1.55)');

  const tablet = computeHeroStageLayout(
    { centerX: 310, topCardTop: 25, colWidth: 210, pillBottom: 88 },
    adminTransform
  );
  assert.ok(tablet.stageScale > 0.75 && tablet.stageScale < 0.78);
  assert.equal(tablet.left, 310);
  // Shifts stage down relative to topCard so head aligned under pill on Laptop stays under pill on Tablet
  assert.equal(tablet.top, 36);
  assert.equal(tablet.imgTransform, laptop.imgTransform);

  const mobile = computeHeroStageLayout(
    { centerX: 148, topCardTop: 11, colWidth: 92, pillBottom: 52 },
    adminTransform
  );
  assert.ok(mobile.stageScale > 0.32 && mobile.stageScale < 0.35);
  assert.equal(mobile.left, 148);
  // Shifts stage down relative to topCard so head never covers the PORTOFOLIO pill on Mobile
  assert.equal(mobile.top, 29);
  assert.equal(mobile.imgTransform, laptop.imgTransform);
});

test('Firebase Auth helpers classify redirect-fallback errors and format Indonesian messages clearly', () => {
  assert.equal(extractFirebaseAuthCode({ code: 'auth/popup-blocked' }), 'auth/popup-blocked');
  assert.equal(
    extractFirebaseAuthCode(new Error('Firebase: Error (auth/unauthorized-domain).')),
    'auth/unauthorized-domain'
  );
  assert.equal(shouldFallbackToRedirectAuth('auth/popup-blocked'), true);
  assert.equal(
    shouldFallbackToRedirectAuth('auth/operation-not-supported-in-this-environment'),
    true
  );
  assert.equal(shouldFallbackToRedirectAuth('auth/unauthorized-domain'), false);
  assert.equal(shouldFallbackToRedirectAuth('auth/popup-closed-by-user'), false);

  const domainMsg = formatFirebaseAuthError(
    { code: 'auth/unauthorized-domain' },
    'portofolio-pak-ari-sensei.vercel.app'
  );
  assert.match(domainMsg, /portofolio-pak-ari-sensei\.vercel\.app/);
  assert.match(domainMsg, /Authorized domains/);

  const closedMsg = formatFirebaseAuthError({ code: 'auth/popup-closed-by-user' });
  assert.match(closedMsg, /Login via Halaman Google/);
});

test('FONT_PRESET_OPTIONS and isValidFontPreset validate curated Aa font styles', () => {
  assert.equal(FONT_PRESET_OPTIONS.length, 4);
  for (const preset of FONT_PRESET_OPTIONS) {
    assert.equal(isValidFontPreset(preset.id), true);
    assert.ok(preset.label.length > 0 && preset.previewFont.length > 0);
  }
  assert.equal(isValidFontPreset('comic-sans'), false);
  assert.equal(isValidFontPreset(null), false);
});

test('clampHeroTransform preserves locked state alongside clamped coordinates', () => {
  const locked = clampHeroTransform(203, -33, 5, true);
  assert.deepEqual(locked, { scale: 203, offsetY: -33, offsetX: 5, locked: true });

  const unlocked = clampHeroTransform(999, -999, 999, false);
  assert.deepEqual(unlocked, {
    scale: HERO_TRANSFORM_BOUNDS.MAX_SCALE,
    offsetY: HERO_TRANSFORM_BOUNDS.MIN_OFFSET_Y,
    offsetX: HERO_TRANSFORM_BOUNDS.MAX_OFFSET_X,
    locked: false,
  });

  const fallback = clampHeroTransform(undefined, undefined, undefined);
  assert.deepEqual(fallback, { scale: 100, offsetY: 0, offsetX: 0, locked: false });
});
