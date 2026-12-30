/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { AdminCmsModal, AdminTab } from './components/AdminCmsModal';
import { AdSenseUnit } from './components/AdSenseUnit';
import { HomeView } from './components/HomeView';
import { InAppViewerModal, InAppViewerTarget } from './components/InAppViewerModal';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallPrompt';
import { PublicPagesView } from './components/PublicPagesView';
import {
  ActiveNeonColor,
  ContentItem,
  DEFAULT_ADSENSE_CONFIG,
  DEFAULT_ARTICLES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_PORTFOLIO,
  DEFAULT_RTDB_CONFIG,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_VAULT_ITEMS,
  FONT_PRESET_OPTIONS,
  FontPresetId,
  MenuItemConfig,
  NEON_THEME_OPTIONS,
  NeonThemeMode,
  PageName,
  SiteSettings,
  VaultItem,
  buildFullBackupPayload,
  buildSvgThumb,
  extractFirebaseAuthCode,
  formatFirebaseAuthError,
  getDigitalWorks,
  getEnabledMenuItems,
  getLinkHostLabel,
  NEW_PJOK_CATALOG_IDS,
  isValidFontPreset,
  isValidNeonTheme,
  mergeMissingCatalogWorks,
  normalizeLink,
  removeContentItem,
  removeVaultItem,
  resolveSafeImageUrl,
  shouldFallbackToRedirectAuth,
  shouldInterceptExternalLink,
  toggleNeonTheme,
  upsertContentItem,
  upsertVaultItem,
} from './utils/cmsLogic';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isVerifiedAdminUser,
  OperationType,
  pushBackupToRtdb,
} from './utils/firebase';
import {
  applyDocumentSeoMeta,
  buildArticleUrl,
  findArticleBySlug,
  getArticleSlug,
  getPageSeoMeta,
} from './utils/seo';
import { SafeRichText } from './components/SafeRichText';
import { countWords } from './utils/richText';

const STORAGE_KEYS = {
  SETTINGS: 'ari_sensei_site_settings_v1',
  HERO_TRANSFORM: 'ari_sensei_hero_transform_v1',
  ARTICLES: 'ari_sensei_articles_v1',
  PORTFOLIO: 'ari_sensei_portfolio_v1',
  VAULT: 'ari_sensei_vault_v1',
  THEME: 'ari_sensei_theme_v1',
  NEON_THEME: 'ari_sensei_neon_theme_v1',
  FONT_PRESET: 'ari_sensei_font_preset_v1',
  WORKS_SEED_V2: 'ari_sensei_works_seed_v2',
  WORKS_SEED_V2_CLOUD: 'ari_sensei_works_seed_v2_cloud',
};

function readSavedHeroTransform(): SiteSettings['heroTransform'] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HERO_TRANSFORM);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Number.isFinite(Number(parsed.scale)) &&
      Number.isFinite(Number(parsed.offsetY)) &&
      Number.isFinite(Number(parsed.offsetX))
    ) {
      return {
        scale: Number(parsed.scale),
        offsetY: Number(parsed.offsetY),
        offsetX: Number(parsed.offsetX),
        locked: Boolean(parsed.locked),
      };
    }
  } catch {
    // Ignore parse error
  }
  return null;
}

function persistHeroTransform(transform?: SiteSettings['heroTransform']) {
  if (!transform) return;
  try {
    localStorage.setItem(
      STORAGE_KEYS.HERO_TRANSFORM,
      JSON.stringify({
        scale: Number.isFinite(Number(transform.scale)) ? Number(transform.scale) : 100,
        offsetY: Number.isFinite(Number(transform.offsetY)) ? Number(transform.offsetY) : 0,
        offsetX: Number.isFinite(Number(transform.offsetX)) ? Number(transform.offsetX) : 0,
        locked: Boolean(transform.locked),
      })
    );
  } catch {
    // Ignore storage error
  }
}

const VALID_PAGES: PageName[] = [
  'home',
  'about',
  'writer',
  'design',
  'learning',
  'products',
  'privacy',
  'terms',
  'disclaimer',
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [neonTheme, setNeonTheme] = useState<NeonThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.NEON_THEME);
      return isValidNeonTheme(saved) ? saved : 'default';
    } catch {
      return 'default';
    }
  });

  const [fontPreset, setFontPreset] = useState<FontPresetId>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FONT_PRESET);
      return isValidFontPreset(saved) ? saved : 'modern';
    } catch {
      return 'modern';
    }
  });

  const [activePage, setActivePage] = useState<PageName>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const pageParam = (params.get('page') || '').trim() as PageName;
      if (VALID_PAGES.includes(pageParam)) return pageParam;
      if (params.get('artikel')) return 'writer';
    } catch {
      // Ignore URL parsing errors
    }
    const hash = window.location.hash.replace('#', '').trim() as PageName;
    return VALID_PAGES.includes(hash) ? hash : 'home';
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const lastLocalHeroSaveAtRef = useRef<number>(0);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const savedHero = readSavedHeroTransform();
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SITE_SETTINGS,
          ...parsed,
          heroTransform: savedHero
            ? savedHero
            : {
                ...DEFAULT_SITE_SETTINGS.heroTransform,
                ...(parsed.heroTransform || {}),
                locked: Boolean(parsed.heroTransform?.locked),
              },
          photos: { ...DEFAULT_SITE_SETTINGS.photos, ...(parsed.photos || {}) },
          socials: { ...DEFAULT_SITE_SETTINGS.socials, ...(parsed.socials || {}) },
          menuItems:
            Array.isArray(parsed.menuItems) && parsed.menuItems.length > 0
              ? parsed.menuItems
              : DEFAULT_MENU_ITEMS,
          digitalWorks: (() => {
            const loaded = getDigitalWorks(parsed.digitalWorks);
            try {
              if (localStorage.getItem(STORAGE_KEYS.WORKS_SEED_V2) !== '1') {
                const mergedWorks = mergeMissingCatalogWorks(loaded, NEW_PJOK_CATALOG_IDS);
                localStorage.setItem(STORAGE_KEYS.WORKS_SEED_V2, '1');
                return mergedWorks.items;
              }
            } catch {
              // Ignore storage access errors
            }
            return loaded;
          })(),
          adsense: {
            ...DEFAULT_ADSENSE_CONFIG,
            ...(parsed.adsense || {}),
          },
          rtdbConfig: {
            ...DEFAULT_RTDB_CONFIG,
            ...(parsed.rtdbConfig || {}),
          },
        };
      }
    } catch {
      // Fallback to default
    }
    return savedHero
      ? { ...DEFAULT_SITE_SETTINGS, heroTransform: savedHero }
      : DEFAULT_SITE_SETTINGS;
  });

  const [articles, setArticles] = useState<ContentItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ARTICLES);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback to default
    }
    return DEFAULT_ARTICLES;
  });

  const [portfolio, setPortfolio] = useState<ContentItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback to default
    }
    return DEFAULT_PORTFOLIO;
  });

  const [vaultItems, setVaultItems] = useState<VaultItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VAULT);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback to default
    }
    return DEFAULT_VAULT_ITEMS;
  });

  const [detailModal, setDetailModal] = useState<{
    kind: 'articles' | 'portfolio';
    item: ContentItem;
  } | null>(null);

  const [inAppViewer, setInAppViewer] = useState<InAppViewerTarget | null>(null);
  const viewerHistoryPushedRef = useRef(false);

  const [adminOpen, setAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTab>('overview');
  const [authErrorNotice, setAuthErrorNotice] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);

  // Track raw Firestore document metadata (createdAt, authorUid) so updates preserve immutable fields
  const firestoreDocMetaRef = useRef<
    Record<string, { createdAt?: Timestamp; authorUid?: string }>
  >({});

  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2600);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-neon', neonTheme);
    try {
      localStorage.setItem(STORAGE_KEYS.NEON_THEME, neonTheme);
    } catch {
      // Ignore storage error
    }
  }, [neonTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontPreset);
    try {
      localStorage.setItem(STORAGE_KEYS.FONT_PRESET, fontPreset);
    } catch {
      // Ignore storage error
    }
  }, [fontPreset]);

  const pendingArticleSlugRef = useRef<string | null>(
    (() => {
      try {
        return new URLSearchParams(window.location.search).get('artikel');
      } catch {
        return null;
      }
    })()
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailModal(null);
      }
    };
    const syncFromUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const articleSlug = params.get('artikel');
        if (articleSlug) {
          const found = findArticleBySlug(articles, articleSlug);
          if (found) {
            setActivePage('writer');
            setDetailModal({ kind: 'articles', item: found });
            return;
          }
        }
        const pageParam = (params.get('page') || '').trim() as PageName;
        if (VALID_PAGES.includes(pageParam)) {
          setDetailModal(null);
          setActivePage(pageParam);
          return;
        }
      } catch {
        // Ignore URL parsing errors
      }
      const hash = window.location.hash.replace('#', '').trim() as PageName;
      if (VALID_PAGES.includes(hash)) {
        setDetailModal(null);
        setActivePage(hash);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [articles]);

  // Auto-open article when loaded directly from ?artikel=<slug> (e.g. Google Search or shared link)
  useEffect(() => {
    const slug = pendingArticleSlugRef.current;
    if (!slug || articles.length === 0) return;
    const found = findArticleBySlug(articles, slug);
    if (found) {
      pendingArticleSlugRef.current = null;
      setActivePage('writer');
      setDetailModal({ kind: 'articles', item: found });
    }
  }, [articles]);

  // Dynamically update document title, meta description, canonical URL, OpenGraph & Schema.org JSON-LD
  useEffect(() => {
    const activeArticle =
      detailModal?.kind === 'articles' ? detailModal.item : undefined;
    const seoMeta = getPageSeoMeta(activePage, siteSettings, activeArticle);
    applyDocumentSeoMeta(seoMeta);
  }, [activePage, detailModal, siteSettings]);

  // Intercept external links globally so users stay inside the PWA with Back / Home controls
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.dataset.externalDirect === 'true') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (!shouldInterceptExternalLink(rawHref, window.location.origin)) return;

      e.preventDefault();
      e.stopPropagation();

      const safeHref = normalizeLink(rawHref);
      const cardHeading = anchor
        .closest('article')
        ?.querySelector('h4, h3, h2')
        ?.textContent?.trim();
      const rawText = anchor.textContent?.replace(/[↗→↓←]+/g, '').trim();
      const ariaTitle = anchor.getAttribute('aria-label')?.trim();
      const genericLabel =
        !rawText ||
        /^(buka|kunjungi|mainkan|lihat|buka aplikasi|kunjungi portal|buka generator)$/i.test(
          rawText
        );
      const title =
        (genericLabel && cardHeading) ||
        ariaTitle ||
        cardHeading ||
        rawText ||
        getLinkHostLabel(safeHref);

      setMobileNavOpen(false);
      setInAppViewer({ url: safeHref, title });

      try {
        window.history.pushState({ ariInAppViewer: true }, '');
        viewerHistoryPushedRef.current = true;
      } catch {
        viewerHistoryPushedRef.current = false;
      }
    };

    const onPopState = () => {
      if (viewerHistoryPushedRef.current) {
        viewerHistoryPushedRef.current = false;
        setInAppViewer(null);
      }
    };

    document.addEventListener('click', onDocumentClick, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  // Dynamically inject Google AdSense Auto Ads script if a live publisherId is configured on a production domain
  useEffect(() => {
    const ads = siteSettings.adsense;
    if (!ads?.enabled || !ads?.autoAds) return;
    const pubId = (ads.publisherId || '').trim();
    const isDemoPubId = pubId === 'ca-pub-6421344123080000';
    const isLocalhost =
      window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (!/^ca-pub-\d{10,20}$/.test(pubId) || isDemoPubId || isLocalhost) return;

    const existingScript =
      document.getElementById('google-adsense-script') ||
      document.querySelector('script[src*="adsbygoogle.js"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'google-adsense-script';
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(pubId)}`;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    }
  }, [siteSettings.adsense]);

  // Listen to Firebase Auth state changes & handle redirect sign-in returns
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (isVerifiedAdminUser(user)) {
        setIsAdmin(true);
        setDemoMode(false);
      }
    });

    getRedirectResult(auth)
      .then(async (cred) => {
        if (!cred?.user) return;
        if (isVerifiedAdminUser(cred.user)) {
          setAuthErrorNotice('');
          setIsAdmin(true);
          setDemoMode(false);
          setAdminOpen(true);
          await syncAllCurrentStateToFirestore(cred.user);
          showToast(`Login berhasil: ${cred.user.email} (Tersinkron ke Firebase Cloud)`);
        } else {
          await signOut(auth);
          const msg = `Akun ${cred.user.email} tidak memiliki akses Administrator. Gunakan akun Google Admin yang terdaftar.`;
          setAuthErrorNotice(msg);
          setAdminOpen(true);
          showToast(msg);
        }
      })
      .catch((err) => {
        const code = extractFirebaseAuthCode(err);
        if (code && code !== 'auth/no-current-user') {
          const msg = formatFirebaseAuthError(err, window.location.hostname);
          setAuthErrorNotice(msg);
          setAdminOpen(true);
          showToast(msg);
        }
      });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Helper to sanitize SiteSettings into exact schema required by firestore.rules
  const buildFirestoreSiteConfigPayload = (settings: SiteSettings, uid: string) => {
    return {
      fullName: (settings.fullName || DEFAULT_SITE_SETTINGS.fullName).slice(0, 120),
      degreeName: (settings.degreeName || DEFAULT_SITE_SETTINGS.degreeName).slice(0, 160),
      brandAlias: (settings.brandAlias || DEFAULT_SITE_SETTINGS.brandAlias).slice(0, 120),
      handle: (settings.handle || '').slice(0, 80),
      subtitle: (settings.subtitle || '').slice(0, 240),
      roleLine: (settings.roleLine || '').slice(0, 240),
      bioShort: (settings.bioShort || '').slice(0, 800),
      introBio: (settings.introBio || '').slice(0, 1500),
      aboutBio: (settings.aboutBio || '').slice(0, 3000),
      tagline: (settings.tagline || '').slice(0, 240),
      heroTransform: {
        scale: Number.isFinite(Number(settings.heroTransform?.scale))
          ? Number(settings.heroTransform.scale)
          : 100,
        offsetY: Number.isFinite(Number(settings.heroTransform?.offsetY))
          ? Number(settings.heroTransform.offsetY)
          : 0,
        offsetX: Number.isFinite(Number(settings.heroTransform?.offsetX))
          ? Number(settings.heroTransform.offsetX)
          : 0,
        locked: Boolean(settings.heroTransform?.locked),
      },
      photos: {
        hero: settings.photos?.hero || '',
        avatar: settings.photos?.avatar || '',
        writerCard: settings.photos?.writerCard || '',
        gallery1: settings.photos?.gallery1 || '',
        gallery2: settings.photos?.gallery2 || '',
        aboutPhoto: settings.photos?.aboutPhoto || '',
      },
      socials: {
        instagram: settings.socials?.instagram || '',
        facebook: settings.socials?.facebook || '',
        youtube: settings.socials?.youtube || '',
        tiktok: settings.socials?.tiktok || '',
        lynkid: settings.socials?.lynkid || '',
        whatsapp: settings.socials?.whatsapp || '',
        email: settings.socials?.email || '',
      },
      menuItems:
        Array.isArray(settings.menuItems) && dataOrDefaultMenuItems(settings.menuItems).length > 0
          ? dataOrDefaultMenuItems(settings.menuItems)
          : DEFAULT_MENU_ITEMS,
      digitalWorks: getDigitalWorks(settings.digitalWorks)
        .map((w, idx) => ({
          id: (w.id || `work-${idx + 1}`).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || `work-${idx + 1}`,
          categoryKey: w.categoryKey,
          categoryLabel: (w.categoryLabel || '').slice(0, 80),
          title: (w.title || 'Karya Digital').trim().slice(0, 160) || 'Karya Digital',
          badge: (w.badge || '').slice(0, 60),
          description: (w.description || '').slice(0, 600),
          url: normalizeLink(w.url || '').slice(0, 500),
          ctaLabel: (w.ctaLabel || 'Buka Karya ↗').slice(0, 60),
          accent: w.accent,
        }))
        .filter((w) => /^https?:\/\//i.test(w.url) && w.url.length >= 8)
        .slice(0, 60),
      adsense: {
        publisherId: settings.adsense?.publisherId || '',
        headerSlotId: settings.adsense?.headerSlotId || '',
        inArticleSlotId: settings.adsense?.inArticleSlotId || '',
        footerSlotId: settings.adsense?.footerSlotId || '',
        enabled: Boolean(settings.adsense?.enabled ?? true),
        autoAds: Boolean(settings.adsense?.autoAds ?? true),
        showPlaceholderWhenEmpty: Boolean(settings.adsense?.showPlaceholderWhenEmpty ?? true),
      },
      rtdbConfig: {
        databaseUrl:
          settings.rtdbConfig?.databaseUrl || DEFAULT_RTDB_CONFIG.databaseUrl,
        autoSync: Boolean(settings.rtdbConfig?.autoSync ?? false),
        lastBackupAt: settings.rtdbConfig?.lastBackupAt || '',
      },
      authorUid: uid,
      updatedAt: serverTimestamp(),
    };
  };

  function dataOrDefaultMenuItems(items: MenuItemConfig[]) {
    return items.slice(0, 20);
  }

  // Real-time Firestore listeners for site_config/main, articles, portfolio, and admin-only vault_items
  // Aligned with firestore.rules: unauthenticated visitors query where('published', '==', true)
  useEffect(() => {
    const isVerifiedAdmin = isVerifiedAdminUser(firebaseUser);
    const configDocRef = doc(db, 'site_config', 'main');
    const unsubConfig = onSnapshot(
      configDocRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
            const savedHero = readSavedHeroTransform();
            const isRecentLocalSave = Date.now() - lastLocalHeroSaveAtRef.current < 3500;
            const cloudHeroValid =
              data.heroTransform &&
              Number.isFinite(Number(data.heroTransform.scale)) &&
              Number.isFinite(Number(data.heroTransform.offsetY));
            const nextHeroTransform = isRecentLocalSave && savedHero
              ? savedHero
              : cloudHeroValid
                ? {
                    scale: Number(data.heroTransform.scale),
                    offsetY: Number(data.heroTransform.offsetY),
                    offsetX: Number.isFinite(Number(data.heroTransform.offsetX))
                      ? Number(data.heroTransform.offsetX)
                      : 0,
                    locked: Boolean(data.heroTransform.locked),
                  }
                : savedHero || DEFAULT_SITE_SETTINGS.heroTransform;

            persistHeroTransform(nextHeroTransform);

            const cloudWorks = getDigitalWorks(data.digitalWorks);
            const mergedWorksResult = mergeMissingCatalogWorks(cloudWorks, NEW_PJOK_CATALOG_IDS);
            const finalWorks = mergedWorksResult.addedCount > 0 ? mergedWorksResult.items : cloudWorks;

            const merged: SiteSettings = {
              ...DEFAULT_SITE_SETTINGS,
              fullName: data.fullName || DEFAULT_SITE_SETTINGS.fullName,
              degreeName: data.degreeName || DEFAULT_SITE_SETTINGS.degreeName,
              brandAlias: data.brandAlias || DEFAULT_SITE_SETTINGS.brandAlias,
              handle: data.handle ?? DEFAULT_SITE_SETTINGS.handle,
              subtitle: data.subtitle ?? DEFAULT_SITE_SETTINGS.subtitle,
              roleLine: data.roleLine ?? DEFAULT_SITE_SETTINGS.roleLine,
              bioShort: data.bioShort ?? DEFAULT_SITE_SETTINGS.bioShort,
              introBio: data.introBio ?? DEFAULT_SITE_SETTINGS.introBio,
              aboutBio: data.aboutBio ?? DEFAULT_SITE_SETTINGS.aboutBio,
              tagline: data.tagline ?? DEFAULT_SITE_SETTINGS.tagline,
              heroTransform: nextHeroTransform,
              photos: {
                ...DEFAULT_SITE_SETTINGS.photos,
                ...(data.photos || {}),
              },
              socials: {
                ...DEFAULT_SITE_SETTINGS.socials,
                ...(data.socials || {}),
              },
              menuItems:
                Array.isArray(data.menuItems) && data.menuItems.length > 0
                  ? data.menuItems
                  : DEFAULT_MENU_ITEMS,
              digitalWorks: finalWorks,
              adsense: {
                ...DEFAULT_ADSENSE_CONFIG,
                ...(data.adsense || {}),
              },
              rtdbConfig: {
                ...DEFAULT_RTDB_CONFIG,
                ...(data.rtdbConfig || {}),
              },
            };

            if (mergedWorksResult.addedCount > 0 && isVerifiedAdmin && firebaseUser) {
              try {
                if (localStorage.getItem(STORAGE_KEYS.WORKS_SEED_V2_CLOUD) !== '1') {
                  localStorage.setItem(STORAGE_KEYS.WORKS_SEED_V2_CLOUD, '1');
                  localStorage.setItem(STORAGE_KEYS.WORKS_SEED_V2, '1');
                  void setDoc(
                    configDocRef,
                    buildFirestoreSiteConfigPayload(merged, firebaseUser.uid)
                  ).catch(() => {
                    localStorage.removeItem(STORAGE_KEYS.WORKS_SEED_V2_CLOUD);
                  });
                }
              } catch {
                // Ignore storage access errors
              }
            }

            setSiteSettings(merged);
            try {
              localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
            } catch {
              // Ignore local storage quota
            }
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, 'site_config/main');
        } catch {
          // Non-fatal in background listener
        }
      }
    );

    const articlesQuery = isVerifiedAdmin
      ? collection(db, 'articles')
      : query(collection(db, 'articles'), where('published', '==', true));

    const unsubArticles = onSnapshot(
      articlesQuery,
      (snap) => {
        if (!snap.empty) {
          const sortable: Array<{ item: ContentItem; ts: number }> = [];
          snap.forEach((docSnap) => {
            const d = docSnap.data();
            firestoreDocMetaRef.current[`articles/${docSnap.id}`] = {
              createdAt: d.createdAt,
              authorUid: d.authorUid,
            };
            const ts =
              d.createdAt && typeof d.createdAt.toMillis === 'function'
                ? d.createdAt.toMillis()
                : typeof d.createdAt === 'string'
                  ? Date.parse(d.createdAt) || 0
                  : 0;
            sortable.push({
              ts,
              item: {
                id: docSnap.id,
                title: d.title || 'Tanpa Judul',
                category: d.category || 'Artikel',
                summary: d.summary || '',
                body: d.body || '',
                imageUrl: d.imageUrl || '',
                published: Boolean(d.published ?? true),
              },
            });
          });
          sortable.sort((a, b) => b.ts - a.ts);
          const list = sortable.map((entry) => entry.item);
          setArticles(list);
          try {
            localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(list));
          } catch {
            // Ignore
          }
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'articles');
        } catch {
          // Non-fatal
        }
      }
    );

    const portfolioQuery = isVerifiedAdmin
      ? collection(db, 'portfolio')
      : query(collection(db, 'portfolio'), where('published', '==', true));

    const unsubPortfolio = onSnapshot(
      portfolioQuery,
      (snap) => {
        if (!snap.empty) {
          const list: ContentItem[] = [];
          snap.forEach((docSnap) => {
            const d = docSnap.data();
            firestoreDocMetaRef.current[`portfolio/${docSnap.id}`] = {
              createdAt: d.createdAt,
              authorUid: d.authorUid,
            };
            list.push({
              id: docSnap.id,
              title: d.title || 'Tanpa Judul',
              category: d.category || 'Portofolio',
              summary: d.summary || '',
              body: d.body || '',
              imageUrl: d.imageUrl || '',
              published: Boolean(d.published ?? true),
            });
          });
          setPortfolio(list);
          try {
            localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(list));
          } catch {
            // Ignore
          }
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'portfolio');
        } catch {
          // Non-fatal
        }
      }
    );

    const unsubVault = isVerifiedAdmin
      ? onSnapshot(
          collection(db, 'vault_items'),
          (snap) => {
            if (!snap.empty) {
              const list: VaultItem[] = [];
              snap.forEach((docSnap) => {
                const d = docSnap.data();
                firestoreDocMetaRef.current[`vault_items/${docSnap.id}`] = {
                  createdAt: d.createdAt,
                  authorUid: d.authorUid,
                };
                const createdIso =
                  d.createdAt && typeof d.createdAt.toDate === 'function'
                    ? d.createdAt.toDate().toISOString()
                    : new Date().toISOString();
                const updatedIso =
                  d.updatedAt && typeof d.updatedAt.toDate === 'function'
                    ? d.updatedAt.toDate().toISOString()
                    : createdIso;
                list.push({
                  id: docSnap.id,
                  title: d.title || 'Dokumen',
                  kind: d.kind || 'document',
                  category: d.category || 'Arsip',
                  fileName: d.fileName || '',
                  mimeType: d.mimeType || '',
                  sizeBytes: Number(d.sizeBytes) || 0,
                  dataUrl: d.dataUrl || '',
                  notes: d.notes || '',
                  createdAt: createdIso,
                  updatedAt: updatedIso,
                });
              });
              setVaultItems(list);
              try {
                localStorage.setItem(STORAGE_KEYS.VAULT, JSON.stringify(list));
              } catch {
                // Ignore
              }
            }
          },
          (err) => {
            try {
              handleFirestoreError(err, OperationType.LIST, 'vault_items');
            } catch {
              // Non-fatal
            }
          }
        )
      : () => {};

    return () => {
      unsubConfig();
      unsubArticles();
      unsubPortfolio();
      unsubVault();
    };
  }, [firebaseUser]);

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    showToast(next === 'light' ? 'Mode Terang Aktif' : 'Mode Gelap Aktif');
  };

  const handleToggleNeonTheme = (color: ActiveNeonColor) => {
    const next = toggleNeonTheme(neonTheme, color);
    setNeonTheme(next);
    if (next === 'default') {
      showToast('Lampu Neon Dimatikan (Warna Standar)');
    } else {
      showToast(`${NEON_THEME_OPTIONS[next].label} Aktif`);
    }
  };

  const handleSelectFontPreset = (next: FontPresetId) => {
    setFontPreset(next);
    const meta = FONT_PRESET_OPTIONS.find((item) => item.id === next);
    if (meta) {
      showToast(`Model tulisan: ${meta.label} (${meta.desc})`);
    }
  };

  const handleNavigatePage = (pageName: PageName = 'home') => {
    const target = VALID_PAGES.includes(pageName) ? pageName : 'home';
    setActivePage(target);
    try {
      const nextUrl =
        target === 'home'
          ? window.location.pathname
          : `${window.location.pathname}?page=${encodeURIComponent(target)}`;
      if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
    } catch {
      // Ignore history error in restricted frame
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDetail = (kind: 'articles' | 'portfolio', item: ContentItem) => {
    setDetailModal({ kind, item });
    if (kind === 'articles') {
      try {
        const slug = getArticleSlug(item);
        const nextUrl = `${window.location.pathname}?artikel=${encodeURIComponent(slug)}`;
        window.history.pushState({ ariArticle: slug }, '', nextUrl);
      } catch {
        // Ignore history error in restricted frame
      }
    }
  };

  const handleCloseDetail = () => {
    setDetailModal(null);
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('artikel')) {
        const nextUrl =
          activePage === 'home'
            ? window.location.pathname
            : `${window.location.pathname}?page=${encodeURIComponent(activePage)}`;
        window.history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore history error in restricted frame
    }
  };

  const handleJump = (target: PageName | 'contact') => {
    if (target === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    handleNavigatePage(target);
  };

  const handleOpenAdmin = (initialTab = 'overview') => {
    setAdminInitialTab(initialTab as AdminTab);
    setAdminOpen(true);
  };

  // Seed current local data into Firestore when verified admin logs in for the first time
  const syncAllCurrentStateToFirestore = async (user: User) => {
    if (!isVerifiedAdminUser(user)) return;
    try {
      await setDoc(
        doc(db, 'site_config', 'main'),
        buildFirestoreSiteConfigPayload(siteSettings, user.uid)
      );
      for (const art of articles) {
        const metaKey = `articles/${art.id}`;
        const existingMeta = firestoreDocMetaRef.current[metaKey];
        await setDoc(doc(db, 'articles', art.id), {
          title: (art.title || 'Artikel').slice(0, 240),
          category: (art.category || 'Edukasi').slice(0, 80),
          summary: (art.summary || '').slice(0, 1000),
          body: (art.body || '').slice(0, 40000),
          imageUrl: (art.imageUrl || '').slice(0, 700000),
          published: Boolean(art.published ?? true),
          authorUid: existingMeta?.authorUid || user.uid,
          createdAt: existingMeta?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const port of portfolio) {
        const metaKey = `portfolio/${port.id}`;
        const existingMeta = firestoreDocMetaRef.current[metaKey];
        await setDoc(doc(db, 'portfolio', port.id), {
          title: (port.title || 'Portofolio').slice(0, 240),
          category: (port.category || 'Desain').slice(0, 80),
          summary: (port.summary || '').slice(0, 1000),
          body: (port.body || '').slice(0, 40000),
          imageUrl: (port.imageUrl || '').slice(0, 700000),
          published: Boolean(port.published ?? true),
          authorUid: existingMeta?.authorUid || user.uid,
          createdAt: existingMeta?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const v of vaultItems) {
        const metaKey = `vault_items/${v.id}`;
        const existingMeta = firestoreDocMetaRef.current[metaKey];
        await setDoc(doc(db, 'vault_items', v.id), {
          title: (v.title || 'Dokumen').slice(0, 200),
          kind: v.kind || 'document',
          category: (v.category || 'Arsip').slice(0, 80),
          fileName: (v.fileName || '').slice(0, 180),
          mimeType: (v.mimeType || '').slice(0, 120),
          sizeBytes: Math.max(0, Number(v.sizeBytes) || 0),
          dataUrl: (v.dataUrl || '').slice(0, 750000),
          notes: (v.notes || '').slice(0, 10000),
          authorUid: existingMeta?.authorUid || user.uid,
          createdAt: existingMeta?.createdAt || serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'site_config/main');
      } catch {
        // Logged via handleFirestoreError
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (isVerifiedAdminUser(cred.user)) {
        setIsAdmin(true);
        setDemoMode(false);
        await syncAllCurrentStateToFirestore(cred.user);
        showToast(`Login berhasil: ${cred.user.email} (Tersinkron ke Firebase Cloud)`);
      } else {
        await signOut(auth);
        throw new Error(
          `Akun ${cred.user.email} tidak memiliki akses Administrator. Gunakan akun Google Admin yang terdaftar.`
        );
      }
    } catch (err) {
      const code = extractFirebaseAuthCode(err);
      if (shouldFallbackToRedirectAuth(code)) {
        showToast('Mengalihkan ke halaman Login Google...');
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      throw new Error(formatFirebaseAuthError(err, window.location.hostname));
    }
  };

  const handleGoogleRedirectLogin = async () => {
    try {
      showToast('Membuka halaman Login Google...');
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      throw new Error(formatFirebaseAuthError(err, window.location.hostname));
    }
  };

  const handleEmailLogin = async (email: string, pass: string) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      if (isVerifiedAdminUser(cred.user)) {
        setIsAdmin(true);
        setDemoMode(false);
        await syncAllCurrentStateToFirestore(cred.user);
        showToast(`Login berhasil: ${cred.user.email}`);
      } else {
        await signOut(auth);
        throw new Error(
          `Akun ${cred.user.email} tidak memiliki akses Administrator.`
        );
      }
    } catch (err) {
      const code = extractFirebaseAuthCode(err);
      if (code) {
        throw new Error(formatFirebaseAuthError(err, window.location.hostname));
      }
      throw err;
    }
  };

  const handleLogout = async () => {
    try {
      if (firebaseUser) {
        await signOut(auth);
      }
    } catch {
      // Ignore signout error
    }
    setDemoMode(false);
    setIsAdmin(false);
    showToast('Keluar dari Studio Admin CMS');
  };

  const triggerRtdbAutoSyncIfEnabled = (nextState: {
    siteSettings: SiteSettings;
    articles: ContentItem[];
    portfolio: ContentItem[];
    vaultItems: VaultItem[];
  }) => {
    const cfg = nextState.siteSettings.rtdbConfig;
    if (!cfg?.autoSync || !cfg?.databaseUrl) return;
    const payload = buildFullBackupPayload({
      ...nextState,
      source: 'rtdb-auto-sync',
    });
    pushBackupToRtdb(cfg.databaseUrl, payload).catch(() => {
      // Silent background sync
    });
  };

  const handleSaveSettings = (newSettings: SiteSettings, msg?: string) => {
    lastLocalHeroSaveAtRef.current = Date.now();
    persistHeroTransform(newSettings.heroTransform);
    setSiteSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    } catch {
      // Lightweight hero transform key already persisted above
    }
    if (isVerifiedAdminUser(auth.currentUser) && auth.currentUser) {
      setDoc(
        doc(db, 'site_config', 'main'),
        buildFirestoreSiteConfigPayload(newSettings, auth.currentUser.uid)
      ).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.WRITE, 'site_config/main');
        } catch {
          // Handled
        }
        showToast(
          'Tersimpan di perangkat ini, namun gagal sinkron ke Cloud (periksa ukuran foto / koneksi).'
        );
      });
    }
    triggerRtdbAutoSyncIfEnabled({
      siteSettings: newSettings,
      articles,
      portfolio,
      vaultItems,
    });
    if (msg) showToast(msg);
  };

  const handleImportAllData = (data: {
    siteSettings?: Partial<SiteSettings>;
    articles?: ContentItem[];
    portfolio?: ContentItem[];
    vaultItems?: VaultItem[];
  }) => {
    if (data.siteSettings) {
      const mergedSettings: SiteSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...data.siteSettings,
        photos: {
          ...DEFAULT_SITE_SETTINGS.photos,
          ...(data.siteSettings.photos || {}),
        },
        socials: {
          ...DEFAULT_SITE_SETTINGS.socials,
          ...(data.siteSettings.socials || {}),
        },
        menuItems:
          Array.isArray(data.siteSettings.menuItems) && data.siteSettings.menuItems.length > 0
            ? data.siteSettings.menuItems
            : DEFAULT_MENU_ITEMS,
        digitalWorks: Array.isArray(data.siteSettings.digitalWorks)
          ? getDigitalWorks(data.siteSettings.digitalWorks)
          : getDigitalWorks(siteSettings.digitalWorks),
        adsense: {
          ...DEFAULT_ADSENSE_CONFIG,
          ...(data.siteSettings.adsense || {}),
        },
        rtdbConfig: {
          ...DEFAULT_RTDB_CONFIG,
          ...(data.siteSettings.rtdbConfig || {}),
        },
      };
      handleSaveSettings(mergedSettings);
    }
    if (Array.isArray(data.articles)) {
      setArticles(data.articles);
      try {
        localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(data.articles));
      } catch {
        // Ignore
      }
    }
    if (Array.isArray(data.portfolio)) {
      setPortfolio(data.portfolio);
      try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(data.portfolio));
      } catch {
        // Ignore
      }
    }
    if (Array.isArray(data.vaultItems)) {
      setVaultItems(data.vaultItems);
      try {
        localStorage.setItem(STORAGE_KEYS.VAULT, JSON.stringify(data.vaultItems));
      } catch {
        // Ignore
      }
    }
    if (isVerifiedAdminUser(auth.currentUser) && auth.currentUser) {
      syncAllCurrentStateToFirestore(auth.currentUser);
    }
    showToast('Data Backup CMS & Brankas Data berhasil dipulihkan!');
  };

  const handleSaveContent = (
    kind: 'articles' | 'portfolio',
    payload: Omit<ContentItem, 'id'>,
    editId?: string
  ) => {
    const safePayload: Omit<ContentItem, 'id'> = {
      ...payload,
      imageUrl: resolveSafeImageUrl(
        payload.imageUrl,
        payload.title,
        payload.category,
        kind
      ),
    };

    let savedItem: ContentItem | undefined;
    let nextArticles = articles;
    let nextPortfolio = portfolio;

    if (kind === 'articles') {
      const updated = upsertContentItem(articles, safePayload, editId);
      nextArticles = updated;
      savedItem = editId ? updated.find((x) => x.id === editId) : updated[0];
      setArticles(updated);
      try {
        localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(updated));
      } catch {
        // Ignore
      }
    } else {
      const updated = upsertContentItem(portfolio, safePayload, editId);
      nextPortfolio = updated;
      savedItem = editId ? updated.find((x) => x.id === editId) : updated[0];
      setPortfolio(updated);
      try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(updated));
      } catch {
        // Ignore
      }
    }

    if (savedItem && isVerifiedAdminUser(auth.currentUser) && auth.currentUser) {
      const metaKey = `${kind}/${savedItem.id}`;
      const existingMeta = firestoreDocMetaRef.current[metaKey];
      setDoc(doc(db, kind, savedItem.id), {
        title: (savedItem.title || 'Konten').slice(0, 240),
        category: (savedItem.category || (kind === 'articles' ? 'Edukasi' : 'Desain')).slice(0, 80),
        summary: (savedItem.summary || '').slice(0, 1000),
        body: (savedItem.body || '').slice(0, 40000),
        imageUrl: (savedItem.imageUrl || '').slice(0, 700000),
        published: Boolean(savedItem.published ?? true),
        authorUid: existingMeta?.authorUid || auth.currentUser.uid,
        createdAt: existingMeta?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      }).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.WRITE, `${kind}/${savedItem?.id}`);
        } catch {
          // Handled
        }
      });
    }

    triggerRtdbAutoSyncIfEnabled({
      siteSettings,
      articles: nextArticles,
      portfolio: nextPortfolio,
      vaultItems,
    });
  };

  const handleDeleteContent = (kind: 'articles' | 'portfolio', id: string) => {
    let nextArticles = articles;
    let nextPortfolio = portfolio;
    if (kind === 'articles') {
      const updated = removeContentItem(articles, id);
      nextArticles = updated;
      setArticles(updated);
      try {
        localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(updated));
      } catch {
        // Ignore
      }
    } else {
      const updated = removeContentItem(portfolio, id);
      nextPortfolio = updated;
      setPortfolio(updated);
      try {
        localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(updated));
      } catch {
        // Ignore
      }
    }

    if (isVerifiedAdminUser(auth.currentUser)) {
      deleteDoc(doc(db, kind, id)).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.DELETE, `${kind}/${id}`);
        } catch {
          // Handled
        }
      });
    }

    triggerRtdbAutoSyncIfEnabled({
      siteSettings,
      articles: nextArticles,
      portfolio: nextPortfolio,
      vaultItems,
    });
  };

  const handleSaveVaultItem = (
    payload: Omit<VaultItem, 'id' | 'createdAt' | 'updatedAt'>,
    editId?: string
  ) => {
    const updated = upsertVaultItem(vaultItems, payload, editId);
    const savedItem = editId ? updated.find((x) => x.id === editId) : updated[0];
    setVaultItems(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.VAULT, JSON.stringify(updated));
    } catch {
      // Ignore quota error
    }

    if (savedItem && isVerifiedAdminUser(auth.currentUser) && auth.currentUser) {
      const metaKey = `vault_items/${savedItem.id}`;
      const existingMeta = firestoreDocMetaRef.current[metaKey];
      setDoc(doc(db, 'vault_items', savedItem.id), {
        title: (savedItem.title || 'Dokumen').slice(0, 200),
        kind: savedItem.kind || 'document',
        category: (savedItem.category || 'Arsip').slice(0, 80),
        fileName: (savedItem.fileName || '').slice(0, 180),
        mimeType: (savedItem.mimeType || '').slice(0, 120),
        sizeBytes: Math.max(0, Number(savedItem.sizeBytes) || 0),
        dataUrl: (savedItem.dataUrl || '').slice(0, 750000),
        notes: (savedItem.notes || '').slice(0, 10000),
        authorUid: existingMeta?.authorUid || auth.currentUser.uid,
        createdAt: existingMeta?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      }).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.WRITE, `vault_items/${savedItem.id}`);
        } catch {
          // Handled
        }
      });
    }

    triggerRtdbAutoSyncIfEnabled({
      siteSettings,
      articles,
      portfolio,
      vaultItems: updated,
    });
  };

  const handleDeleteVaultItem = (id: string) => {
    const updated = removeVaultItem(vaultItems, id);
    setVaultItems(updated);
    try {
      localStorage.setItem(STORAGE_KEYS.VAULT, JSON.stringify(updated));
    } catch {
      // Ignore
    }

    if (isVerifiedAdminUser(auth.currentUser)) {
      deleteDoc(doc(db, 'vault_items', id)).catch((err) => {
        try {
          handleFirestoreError(err, OperationType.DELETE, `vault_items/${id}`);
        } catch {
          // Handled
        }
      });
    }

    triggerRtdbAutoSyncIfEnabled({
      siteSettings,
      articles,
      portfolio,
      vaultItems: updated,
    });
  };

  const enabledMenuItems = getEnabledMenuItems(siteSettings.menuItems);

  const renderMenuEntry = (item: MenuItemConfig, isMobile = false) => {
    const isCurrentPage =
      item.type === 'page' && item.page && item.page !== 'contact' && activePage === item.page;
    const baseClasses = isMobile
      ? `nav-item ${
          isCurrentPage ? 'active' : ''
        } py-2 px-2.5 rounded-xl hover:bg-sky-500/15 inline-flex items-center justify-center gap-1`
      : `nav-item ${
          isCurrentPage ? 'active' : ''
        } px-2 md:px-2 lg:px-3.5 py-1.5 rounded-full hover:text-sky-400 transition inline-flex items-center gap-1 whitespace-nowrap`;

    if (item.type === 'link') {
      const href = normalizeLink(item.url || '#');
      return (
        <a
          key={item.id}
          href={href}
          target={item.openInNewTab ? '_blank' : undefined}
          rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
          onClick={() => {
            if (isMobile) setMobileNavOpen(false);
          }}
          className={baseClasses}
        >
          <span>{item.label}</span>
          {item.openInNewTab && (
            <span className="text-[9px] opacity-75" aria-hidden="true">
              ↗
            </span>
          )}
        </a>
      );
    }

    const targetPage = item.page || 'home';
    return (
      <button
        key={item.id}
        type="button"
        data-page={targetPage}
        onClick={() => {
          handleJump(targetPage);
          if (isMobile) setMobileNavOpen(false);
        }}
        className={`${baseClasses} cursor-pointer`}
      >
        <span>{item.label}</span>
      </button>
    );
  };

  return (
    <>
      {/* FULL WEB WRAPPER */}
      <div
        className="w-full max-w-[1260px] mx-auto px-2.5 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-16"
        id="publicSite"
      >
        {/* TOP NAVIGATION BAR (DINAMIS DARI CMS + SUPPORT LINK & NEW TAB) */}
        <nav
          className={`glass-nav ${
            mobileNavOpen ? 'rounded-3xl' : 'rounded-3xl sm:rounded-full'
          } px-3 sm:px-3.5 lg:px-6 py-2 sm:py-2.5 mb-4 sm:mb-5 sticky top-2.5 z-40`}
          id="topbar"
        >
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 lg:gap-3">
            <div className="flex sm:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Menu"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-sky-500/15 transition cursor-pointer"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>

            {/* Compact Brand Label on Mobile HP (<640px) */}
            <button
              type="button"
              onClick={() => handleNavigatePage('home')}
              className="sm:hidden flex-1 text-center font-grotesk font-extrabold text-xs tracking-[0.18em] uppercase truncate px-2 cursor-pointer"
              style={{ color: 'var(--text-main)' }}
            >
              {(siteSettings.brandAlias || 'ARI SENSEI').toUpperCase()}
            </button>

            {/* Menu Bar Items (Centered on Mobile Landscape, Tablet & Desktop) */}
            <div
              id="topNavMenu"
              className="hidden sm:flex items-center justify-center gap-0.5 md:gap-1 lg:gap-3.5 flex-1 min-w-0 overflow-x-auto no-scrollbar text-[10px] md:text-[10.5px] lg:text-xs font-semibold tracking-[0.06em] md:tracking-[0.08em] lg:tracking-[0.14em] py-0.5 font-grotesk"
              style={{ color: 'var(--text-sub)' }}
            >
              {enabledMenuItems.map((item) => renderMenuEntry(item, false))}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Mobile Dark / Light Toggle (tersisa satu tombol rapi di kanan atas HP) */}
              <button
                type="button"
                id="themeToggleBtnMobile"
                onClick={handleToggleTheme}
                aria-label="Ganti Tema Gelap / Terang"
                title={theme === 'light' ? 'Beralih ke Mode Gelap' : 'Beralih ke Mode Terang'}
                className="sm:hidden w-9 h-9 rounded-full border flex items-center justify-center hover:bg-sky-500/15 transition cursor-pointer shrink-0"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--pill-bg)',
                  color: 'var(--text-main)',
                }}
              >
                {theme === 'light' ? (
                  <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg className="w-[17px] h-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
                  </svg>
                )}
              </button>

              {/* In-App PWA Install Button */}
              <div className="hidden sm:block">
                <PWAInstallButton onInstalled={showToast} />
              </div>

              {/* CMS Login (Tablet & Desktop; di HP diakses lewat tombol sidik jari atau menu ☰) */}
              <button
                type="button"
                id="topbarAdminBtn"
                onClick={() => handleOpenAdmin('overview')}
                className="hidden sm:inline-flex items-center px-2.5 lg:px-3.5 py-1.5 lg:py-2 rounded-full text-[9.5px] lg:text-[11px] font-bold tracking-normal lg:tracking-wider border transition cursor-pointer whitespace-nowrap font-grotesk"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--pill-bg)',
                }}
              >
                {firebaseUser?.email ? (
                  <>
                    <span className="lg:hidden">☁️ ADMIN ↗</span>
                    <span className="hidden lg:inline">☁️ ADMIN CLOUD ↗</span>
                  </>
                ) : (
                  <>
                    <span className="lg:hidden">ADMIN ↗</span>
                    <span className="hidden lg:inline">ADMIN CMS ↗</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Expanded Dropdown (khusus portrait <640px agar tidak duplikat di landscape/tablet) */}
          <div
            id="mobileNav"
            className={`${
              mobileNavOpen ? 'grid' : 'hidden'
            } sm:hidden pt-3 pb-1 border-t mt-2.5 grid-cols-3 gap-2 text-center text-[11px] font-semibold tracking-wider`}
            style={{ borderColor: 'var(--border-soft)' }}
          >
            {enabledMenuItems.map((item) => renderMenuEntry(item, true))}
            <div className="col-span-3 pt-1 flex items-center justify-between gap-2">
              <PWAInstallButton compact onInstalled={showToast} />
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  handleOpenAdmin('overview');
                }}
                className="px-3 py-1.5 rounded-xl border text-[10px] font-extrabold font-grotesk cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'var(--pill-bg)',
                  color: 'var(--text-main)',
                }}
              >
                {firebaseUser?.email ? '☁️ ADMIN CLOUD' : 'ADMIN CMS ↗'}
              </button>
            </div>
          </div>
        </nav>

        {/* HALAMAN 1: HOME */}
        {activePage === 'home' && (
          <HomeView
            siteSettings={siteSettings}
            articles={articles}
            theme={theme}
            neonTheme={neonTheme}
            fontPreset={fontPreset}
            onToggleTheme={handleToggleTheme}
            onToggleNeonTheme={handleToggleNeonTheme}
            onSelectFontPreset={handleSelectFontPreset}
            onNavigatePage={handleNavigatePage}
            onJump={handleJump}
            onOpenAdmin={handleOpenAdmin}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {/* HALAMAN 2-9 & FOOTER CONTACT */}
        <PublicPagesView
          activePage={activePage}
          siteSettings={siteSettings}
          articles={articles}
          portfolio={portfolio}
          onNavigatePage={handleNavigatePage}
          onJump={handleJump}
          onOpenDetail={handleOpenDetail}
        />
      </div>

      {/* MODAL DETAIL ARTIKEL / PORTOFOLIO */}
      {detailModal && (
        <div
          id="detailModal"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseDetail();
          }}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto flex items-center justify-center"
        >
          <div
            className="w-full max-w-3xl rounded-3xl border shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto"
            style={{
              background: 'var(--modal-bg)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div
              className="flex items-start justify-between gap-3 border-b pb-4 mb-5"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <div>
                <div
                  id="detailCategory"
                  className="text-[10px] font-extrabold tracking-[0.22em] uppercase text-sky-400 mb-1 font-grotesk"
                >
                  {detailModal.item.category ||
                    (detailModal.kind === 'articles' ? 'Artikel' : 'Portofolio')}
                </div>
                <h3
                  id="detailTitle"
                  className="text-xl sm:text-2xl font-extrabold leading-snug font-grotesk"
                >
                  {detailModal.item.title}
                </h3>
                <div
                  className="text-[11px] mt-1.5 flex flex-wrap items-center gap-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>Oleh {siteSettings.degreeName || 'Ariansyah Imran, S.Pd., Gr.'}</span>
                  <span>•</span>
                  <span>
                    {countWords(detailModal.item.body || detailModal.item.summary || '')}{' '}
                    kata
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {detailModal.kind === 'articles' && (
                  <button
                    type="button"
                    onClick={async () => {
                      const shareUrl = buildArticleUrl(detailModal.item);
                      try {
                        await navigator.clipboard.writeText(shareUrl);
                        showToast('Link artikel berhasil disalin!');
                      } catch {
                        showToast(`Link: ${shareUrl}`);
                      }
                    }}
                    className="px-3 h-9 rounded-full bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-[11px] font-bold text-sky-300 flex items-center gap-1.5 cursor-pointer transition"
                    title="Salin Link Artikel untuk dibagikan atau diinspeksi di Google Search Console"
                  >
                    <span>🔗</span>
                    <span className="hidden sm:inline">Salin Link</span>
                  </button>
                )}
                <button
                  type="button"
                  aria-label="Tutup Detail"
                  onClick={handleCloseDetail}
                  className="w-9 h-9 rounded-full bg-sky-500/15 hover:bg-sky-500/25 flex items-center justify-center font-bold shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            <div id="detailImageWrap" className="mb-5">
              <img
                id="detailImage"
                src={resolveSafeImageUrl(
                  detailModal.item.imageUrl,
                  detailModal.item.title,
                  detailModal.item.category,
                  detailModal.kind
                )}
                alt={detailModal.item.title}
                onError={(e) => {
                  const target = e.currentTarget;
                  const fallback = buildSvgThumb(
                    detailModal.item.category || 'ARI SENSEI',
                    detailModal.item.title,
                    'Pak Ari Sensei · Digital Ecosystem',
                    '#0284c7',
                    '#38bdf8'
                  );
                  if (target.src !== fallback) {
                    target.src = fallback;
                  }
                }}
                className="w-full max-h-80 object-cover rounded-2xl border border-white/10"
              />
            </div>

            <p
              id="detailSummary"
              className="text-sm sm:text-base font-bold mb-4 leading-relaxed"
              style={{ color: 'var(--text-main)' }}
            >
              {detailModal.item.summary}
            </p>
            <SafeRichText
              content={detailModal.item.body || detailModal.item.summary || ''}
              className="text-xs sm:text-sm leading-relaxed"
              style={{ color: 'var(--text-sub)' }}
            />

            {/* Unit Iklan In-Article Google AdSense di Bawah Artikel */}
            <AdSenseUnit
              adsense={siteSettings.adsense}
              slotType="inArticle"
              onNavigatePage={(p) => {
                setDetailModal(null);
                handleNavigatePage(p);
              }}
              className="mt-6"
            />
          </div>
        </div>
      )}

      {/* ADMIN CMS OVERLAY */}
      <AdminCmsModal
        isOpen={adminOpen}
        initialTab={adminInitialTab}
        isAdmin={isAdmin}
        demoMode={demoMode}
        firebaseUserEmail={firebaseUser?.email || null}
        siteSettings={siteSettings}
        articles={articles}
        portfolio={portfolio}
        vaultItems={vaultItems}
        onClose={() => setAdminOpen(false)}
        onGoogleLogin={handleGoogleLogin}
        onGoogleRedirectLogin={handleGoogleRedirectLogin}
        onEmailLogin={handleEmailLogin}
        onLogout={handleLogout}
        onSaveSettings={handleSaveSettings}
        onSaveContent={handleSaveContent}
        onDeleteContent={handleDeleteContent}
        onSaveVaultItem={handleSaveVaultItem}
        onDeleteVaultItem={handleDeleteVaultItem}
        onImportAllData={handleImportAllData}
        authErrorNotice={authErrorNotice}
        onClearAuthError={() => setAuthErrorNotice('')}
        onToast={showToast}
      />

      {/* IN-APP WEB VIEWER (BUKA LINK TANPA KELUAR APLIKASI / NEW TAB) */}
      <InAppViewerModal
        target={inAppViewer}
        onClose={() => {
          if (viewerHistoryPushedRef.current) {
            viewerHistoryPushedRef.current = false;
            try {
              window.history.back();
            } catch {
              // Ignore history error
            }
          }
          setInAppViewer(null);
        }}
        onGoHome={() => {
          viewerHistoryPushedRef.current = false;
          setInAppViewer(null);
          setDetailModal(null);
          setAdminOpen(false);
          handleNavigatePage('home');
        }}
        onToast={showToast}
      />

      {/* OFFLINE CONNECTIVITY INDICATOR */}
      <OfflineIndicator />

      {/* TOAST */}
      <div
        id="toast"
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-sky-500 text-white text-xs font-extrabold shadow-2xl pointer-events-none transition-opacity duration-200 z-[200] ${
          toastVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {toastMsg}
      </div>
    </>
  );
}
