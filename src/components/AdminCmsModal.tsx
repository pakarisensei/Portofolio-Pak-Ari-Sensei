import React, { useEffect, useRef, useState } from 'react';
import {
  AdSenseConfig,
  ContentItem,
  DEFAULT_ADSENSE_CONFIG,
  DEFAULT_MENU_ITEMS,
  DEFAULT_RTDB_CONFIG,
  DIGITAL_WORKS_CATALOG,
  DIGITAL_WORK_CATEGORIES,
  DigitalWorkCategory,
  DigitalWorkItem,
  HERO_TRANSFORM_BOUNDS,
  MAX_DIGITAL_WORKS,
  MenuItemConfig,
  PageName,
  PhotoConfig,
  SiteSettings,
  VaultItem,
  VaultItemKind,
  buildFullBackupPayload,
  buildSvgThumb,
  compressImageToDataUrl,
  evaluateAdSenseReadiness,
  filterVaultItems,
  formatFileSize,
  getDigitalWorks,
  moveDigitalWorkItem,
  moveMenuItem,
  normalizeLink,
  normalizeRtdbUrl,
  parseBackupPayload,
  removeDigitalWorkItem,
  removeMenuItem,
  removeWhiteBgFromEdges,
  resolveSafeImageUrl,
  sanitizeVaultHref,
  upsertDigitalWorkItem,
  upsertMenuItem,
} from '../utils/cmsLogic';
import {
  RtdbSnapshotMeta,
  deleteRtdbSnapshot,
  fetchLatestBackupFromRtdb,
  fetchRtdbSnapshotById,
  listRtdbSnapshots,
  pushBackupToRtdb,
} from '../utils/firebase';
import {
  ARTICLE_DRAFT_BANK,
  ArticleDraftTemplate,
  buildDraftThumbnail,
} from '../data/articleDraftBank';
import { buildSitemapXml } from '../utils/seo';
import { RichArticleEditor } from './RichArticleEditor';
import { countWords, stripHtmlToText } from '../utils/richText';

export type AdminTab =
  | 'overview'
  | 'works'
  | 'menubar'
  | 'photos'
  | 'profile'
  | 'socials'
  | 'articles'
  | 'portfolio'
  | 'adsense'
  | 'vault';

interface AiTopicSuggestion {
  title: string;
  category: string;
  targetKeyword: string;
  estimatedCpcTier: string;
  trafficPotential: string;
}

interface AdminCmsModalProps {
  isOpen: boolean;
  initialTab: AdminTab;
  isAdmin: boolean;
  demoMode: boolean;
  firebaseUserEmail?: string | null;
  siteSettings: SiteSettings;
  articles: ContentItem[];
  portfolio: ContentItem[];
  vaultItems: VaultItem[];
  onClose: () => void;
  onGoogleLogin?: () => Promise<void>;
  onGoogleRedirectLogin?: () => Promise<void>;
  onEmailLogin?: (email: string, pass: string) => Promise<void>;
  onLogout: () => void;
  onSaveSettings: (newSettings: SiteSettings, toastMsg?: string) => void;
  onSaveContent: (
    kind: 'articles' | 'portfolio',
    payload: Omit<ContentItem, 'id'>,
    editId?: string
  ) => void;
  onDeleteContent: (kind: 'articles' | 'portfolio', id: string) => void;
  onSaveVaultItem: (
    payload: Omit<VaultItem, 'id' | 'createdAt' | 'updatedAt'>,
    editId?: string
  ) => void;
  onDeleteVaultItem: (id: string) => void;
  onImportAllData?: (data: {
    siteSettings?: Partial<SiteSettings>;
    articles?: ContentItem[];
    portfolio?: ContentItem[];
    vaultItems?: VaultItem[];
  }) => void;
  authErrorNotice?: string;
  onClearAuthError?: () => void;
  onToast: (msg: string) => void;
}

export const AdminCmsModal: React.FC<AdminCmsModalProps> = ({
  isOpen,
  initialTab,
  isAdmin,
  demoMode,
  firebaseUserEmail,
  siteSettings,
  articles,
  portfolio,
  vaultItems,
  onClose,
  onGoogleLogin,
  onGoogleRedirectLogin,
  onEmailLogin,
  onLogout,
  onSaveSettings,
  onSaveContent,
  onDeleteContent,
  onSaveVaultItem,
  onDeleteVaultItem,
  onImportAllData,
  authErrorNotice,
  onClearAuthError,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [loginIsError, setLoginIsError] = useState(false);
  const [loginMessage, setLoginMessage] = useState(
    'Firebase Firestore & Google Authentication siap. Klik "LOGIN DENGAN AKUN GOOGLE (GMAIL)" untuk masuk sebagai Administrator dan menyimpan data ke Cloud Firebase.'
  );

  // Menu Bar Manager State
  const [menuItems, setMenuItems] = useState<MenuItemConfig[]>(
    siteSettings.menuItems?.length ? siteSettings.menuItems : DEFAULT_MENU_ITEMS
  );
  const [menuEditId, setMenuEditId] = useState('');
  const [menuLabel, setMenuLabel] = useState('');
  const [menuType, setMenuType] = useState<'page' | 'link'>('page');
  const [menuPage, setMenuPage] = useState<PageName | 'contact'>('home');
  const [menuUrl, setMenuUrl] = useState('');
  const [menuNewTab, setMenuNewTab] = useState(false);
  const [menuEnabled, setMenuEnabled] = useState(true);

  // Digital Works Manager State
  const [worksList, setWorksList] = useState<DigitalWorkItem[]>(() =>
    getDigitalWorks(siteSettings.digitalWorks)
  );
  const [workEditId, setWorkEditId] = useState('');
  const [workTitle, setWorkTitle] = useState('');
  const [workCategoryKey, setWorkCategoryKey] = useState<DigitalWorkCategory>('produk_lainnya');
  const [workCategoryLabel, setWorkCategoryLabel] = useState('Produk Lainnya');
  const [workBadge, setWorkBadge] = useState('PRODUK DIGITAL');
  const [workUrl, setWorkUrl] = useState('');
  const [workCtaLabel, setWorkCtaLabel] = useState('Kunjungi Karya ↗');
  const [workAccent, setWorkAccent] = useState<DigitalWorkItem['accent']>('indigo');
  const [workDescription, setWorkDescription] = useState('');
  const [workFilterCat, setWorkFilterCat] = useState<'all' | DigitalWorkCategory>('all');
  const [confirmDeleteWorkId, setConfirmDeleteWorkId] = useState('');
  const [confirmResetWorks, setConfirmResetWorks] = useState(false);

  // Photos Tab State
  const [draftPhotos, setDraftPhotos] = useState<PhotoConfig>(siteSettings.photos);
  const [urlInputs, setUrlInputs] = useState<PhotoConfig>({
    hero:
      siteSettings.photos.hero && !siteSettings.photos.hero.startsWith('data:')
        ? siteSettings.photos.hero
        : '',
    avatar:
      siteSettings.photos.avatar && !siteSettings.photos.avatar.startsWith('data:')
        ? siteSettings.photos.avatar
        : '',
    writerCard:
      siteSettings.photos.writerCard && !siteSettings.photos.writerCard.startsWith('data:')
        ? siteSettings.photos.writerCard
        : '',
    gallery1:
      siteSettings.photos.gallery1 && !siteSettings.photos.gallery1.startsWith('data:')
        ? siteSettings.photos.gallery1
        : '',
    gallery2:
      siteSettings.photos.gallery2 && !siteSettings.photos.gallery2.startsWith('data:')
        ? siteSettings.photos.gallery2
        : '',
    aboutPhoto:
      siteSettings.photos.aboutPhoto && !siteSettings.photos.aboutPhoto.startsWith('data:')
        ? siteSettings.photos.aboutPhoto
        : '',
  });
  const [autoRemoveBg, setAutoRemoveBg] = useState(true);
  const [bgThreshold, setBgThreshold] = useState(230);
  const [heroScale, setHeroScale] = useState(siteSettings.heroTransform?.scale ?? 100);
  const [heroOffsetY, setHeroOffsetY] = useState(siteSettings.heroTransform?.offsetY ?? 0);
  const [heroOffsetX, setHeroOffsetX] = useState(siteSettings.heroTransform?.offsetX ?? 0);
  const [heroLocked, setHeroLocked] = useState(Boolean(siteSettings.heroTransform?.locked));
  const rawHeroImageRef = useRef<HTMLImageElement | null>(null);
  const sliderCommitTimerRef = useRef<number | null>(null);
  const isDraggingHeroRef = useRef(false);
  const pendingHeroTransformRef = useRef<{
    scale: number;
    offsetY: number;
    offsetX: number;
    locked: boolean;
  } | null>(null);
  const draftPhotosRef = useRef<PhotoConfig>(siteSettings.photos);
  draftPhotosRef.current = draftPhotos;

  // Profile Tab State
  const [profileForm, setProfileForm] = useState({
    fullName: siteSettings.fullName,
    degreeName: siteSettings.degreeName,
    brandAlias: siteSettings.brandAlias,
    handle: siteSettings.handle,
    subtitle: siteSettings.subtitle,
    roleLine: siteSettings.roleLine,
    bioShort: siteSettings.bioShort,
    introBio: siteSettings.introBio,
    aboutBio: siteSettings.aboutBio,
    tagline: siteSettings.tagline,
  });

  // Socials Tab State
  const [socialsForm, setSocialsForm] = useState({
    instagram: siteSettings.socials.instagram || '',
    facebook: siteSettings.socials.facebook || '',
    youtube: siteSettings.socials.youtube || '',
    tiktok: siteSettings.socials.tiktok || '',
    lynkid: siteSettings.socials.lynkid || '',
    whatsapp: siteSettings.socials.whatsapp || '',
    email: siteSettings.socials.email || '',
  });

  // AdSense Tab State
  const [adsenseForm, setAdsenseForm] = useState<AdSenseConfig>(
    siteSettings.adsense || DEFAULT_ADSENSE_CONFIG
  );

  // Content Manager (Articles / Portfolio) State
  const [editId, setEditId] = useState('');
  const [contentTitle, setContentTitle] = useState('');
  const [contentCategory, setContentCategory] = useState('');
  const [contentSummary, setContentSummary] = useState('');
  const [contentImageUrl, setContentImageUrl] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [contentPublished, setContentPublished] = useState('true');

  // AI SEO & High-CPC Article Generator State
  const [aiNiche, setAiNiche] = useState(
    'Pickleball, Materi Olahraga PJOK, Aplikasi AI untuk Guru, & Kurikulum Merdeka'
  );
  const [aiTopicInput, setAiTopicInput] = useState('');
  const [aiKeywordInput, setAiKeywordInput] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState<AiTopicSuggestion[]>([]);
  const [aiLoadingTopics, setAiLoadingTopics] = useState(false);
  const [aiLoadingArticle, setAiLoadingArticle] = useState(false);
  const [aiLastResultMeta, setAiLastResultMeta] = useState<{
    seoScore: number;
    seoKeywords: string[];
    monetizationTip: string;
  } | null>(null);
  const [draftBankFilter, setDraftBankFilter] = useState<
    'Semua' | ArticleDraftTemplate['category']
  >('Semua');

  // Vault & RTDB Disaster Recovery State
  const [rtdbUrlInput, setRtdbUrlInput] = useState(
    siteSettings.rtdbConfig?.databaseUrl || DEFAULT_RTDB_CONFIG.databaseUrl
  );
  const [rtdbAutoSync, setRtdbAutoSync] = useState(
    Boolean(siteSettings.rtdbConfig?.autoSync)
  );
  const [rtdbBusy, setRtdbBusy] = useState(false);
  const [rtdbStatusMsg, setRtdbStatusMsg] = useState('');
  const [rtdbSnapshots, setRtdbSnapshots] = useState<RtdbSnapshotMeta[]>([]);

  const [vaultEditId, setVaultEditId] = useState('');
  const [vaultTitle, setVaultTitle] = useState('');
  const [vaultKind, setVaultKind] = useState<VaultItemKind>('document');
  const [vaultCategory, setVaultCategory] = useState('Dokumen Sekolah');
  const [vaultFileName, setVaultFileName] = useState('');
  const [vaultMimeType, setVaultMimeType] = useState('');
  const [vaultSizeBytes, setVaultSizeBytes] = useState(0);
  const [vaultDataUrl, setVaultDataUrl] = useState('');
  const [vaultNotes, setVaultNotes] = useState('');
  const [vaultFilterKind, setVaultFilterKind] = useState<'all' | VaultItemKind>('all');
  const [vaultSearch, setVaultSearch] = useState('');
  const [previewVaultItem, setPreviewVaultItem] = useState<VaultItem | null>(null);

  // Confirm Dialog State
  const [pendingDelete, setPendingDelete] = useState<{
    kind: 'articles' | 'portfolio' | 'vault';
    id: string;
  } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (authErrorNotice) {
      setLoginIsError(true);
      setLoginMessage(authErrorNotice);
    }
  }, [authErrorNotice]);

  useEffect(() => {
    setMenuItems(
      siteSettings.menuItems?.length ? siteSettings.menuItems : DEFAULT_MENU_ITEMS
    );
    setWorksList(getDigitalWorks(siteSettings.digitalWorks));
    setDraftPhotos(siteSettings.photos);
    setUrlInputs({
      hero:
        siteSettings.photos.hero && !siteSettings.photos.hero.startsWith('data:')
          ? siteSettings.photos.hero
          : '',
      avatar:
        siteSettings.photos.avatar && !siteSettings.photos.avatar.startsWith('data:')
          ? siteSettings.photos.avatar
          : '',
      writerCard:
        siteSettings.photos.writerCard && !siteSettings.photos.writerCard.startsWith('data:')
          ? siteSettings.photos.writerCard
          : '',
      gallery1:
        siteSettings.photos.gallery1 && !siteSettings.photos.gallery1.startsWith('data:')
          ? siteSettings.photos.gallery1
          : '',
      gallery2:
        siteSettings.photos.gallery2 && !siteSettings.photos.gallery2.startsWith('data:')
          ? siteSettings.photos.gallery2
          : '',
      aboutPhoto:
        siteSettings.photos.aboutPhoto && !siteSettings.photos.aboutPhoto.startsWith('data:')
          ? siteSettings.photos.aboutPhoto
          : '',
    });
    if (!isDraggingHeroRef.current && !pendingHeroTransformRef.current) {
      setHeroScale(siteSettings.heroTransform?.scale ?? 100);
      setHeroOffsetY(siteSettings.heroTransform?.offsetY ?? 0);
      setHeroOffsetX(siteSettings.heroTransform?.offsetX ?? 0);
      setHeroLocked(Boolean(siteSettings.heroTransform?.locked));
    }
    setProfileForm({
      fullName: siteSettings.fullName,
      degreeName: siteSettings.degreeName,
      brandAlias: siteSettings.brandAlias,
      handle: siteSettings.handle,
      subtitle: siteSettings.subtitle,
      roleLine: siteSettings.roleLine,
      bioShort: siteSettings.bioShort,
      introBio: siteSettings.introBio,
      aboutBio: siteSettings.aboutBio,
      tagline: siteSettings.tagline,
    });
    setSocialsForm({
      instagram: siteSettings.socials.instagram || '',
      facebook: siteSettings.socials.facebook || '',
      youtube: siteSettings.socials.youtube || '',
      tiktok: siteSettings.socials.tiktok || '',
      lynkid: siteSettings.socials.lynkid || '',
      whatsapp: siteSettings.socials.whatsapp || '',
      email: siteSettings.socials.email || '',
    });
    setAdsenseForm(siteSettings.adsense || DEFAULT_ADSENSE_CONFIG);
    setRtdbUrlInput(
      siteSettings.rtdbConfig?.databaseUrl || DEFAULT_RTDB_CONFIG.databaseUrl
    );
    setRtdbAutoSync(Boolean(siteSettings.rtdbConfig?.autoSync));
  }, [siteSettings]);

  useEffect(() => {
    return () => {
      if (sliderCommitTimerRef.current) {
        window.clearTimeout(sliderCommitTimerRef.current);
        sliderCommitTimerRef.current = null;
      }
    };
  }, []);

  const resetContentForm = () => {
    setEditId('');
    setContentTitle('');
    setContentCategory('');
    setContentSummary('');
    setContentImageUrl('');
    setContentBody('');
    setContentPublished('true');
    setAiLastResultMeta(null);
  };

  const resetMenuForm = () => {
    setMenuEditId('');
    setMenuLabel('');
    setMenuType('page');
    setMenuPage('home');
    setMenuUrl('');
    setMenuNewTab(false);
    setMenuEnabled(true);
  };

  const resetWorkForm = () => {
    setWorkEditId('');
    setWorkTitle('');
    setWorkCategoryKey('produk_lainnya');
    setWorkCategoryLabel('Produk Lainnya');
    setWorkBadge('PRODUK DIGITAL');
    setWorkUrl('');
    setWorkCtaLabel('Kunjungi Karya ↗');
    setWorkAccent('indigo');
    setWorkDescription('');
    setConfirmDeleteWorkId('');
    setConfirmResetWorks(false);
  };

  const resetVaultForm = () => {
    setVaultEditId('');
    setVaultTitle('');
    setVaultKind('document');
    setVaultCategory('Dokumen Sekolah');
    setVaultFileName('');
    setVaultMimeType('');
    setVaultSizeBytes(0);
    setVaultDataUrl('');
    setVaultNotes('');
  };

  const handleTabSwitch = (tab: AdminTab) => {
    setActiveTab(tab);
    resetContentForm();
    resetMenuForm();
    resetWorkForm();
    resetVaultForm();
  };

  if (!isOpen) return null;

  const handleEmailLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setLoginIsError(true);
      setLoginMessage('Masukkan email dan password Anda terlebih dahulu.');
      return;
    }
    if (onEmailLogin) {
      try {
        setAuthLoading(true);
        setLoginIsError(false);
        onClearAuthError?.();
        setLoginMessage('Menghubungkan ke Firebase Authentication...');
        await onEmailLogin(email.trim(), password);
      } catch (err) {
        setLoginIsError(true);
        setLoginMessage(
          err instanceof Error
            ? `Login Email gagal: ${err.message}. Gunakan tombol "LOGIN DENGAN AKUN GOOGLE" di bawah.`
            : 'Login gagal, gunakan tombol Login dengan Akun Google.'
        );
      } finally {
        setAuthLoading(false);
      }
    }
  };

  const handleGoogleLogin = async () => {
    if (onGoogleLogin) {
      try {
        setAuthLoading(true);
        setLoginIsError(false);
        onClearAuthError?.();
        setLoginMessage('Membuka jendela Login Google...');
        await onGoogleLogin();
      } catch (err) {
        setLoginIsError(true);
        setLoginMessage(
          err instanceof Error
            ? err.message
            : 'Gagal membuka popup Google Sign-In. Coba tombol "Login via Halaman Google" di bawah.'
        );
      } finally {
        setAuthLoading(false);
      }
    }
  };

  const handleGoogleRedirectLogin = async () => {
    if (onGoogleRedirectLogin) {
      try {
        setAuthLoading(true);
        setLoginIsError(false);
        onClearAuthError?.();
        setLoginMessage('Mengalihkan browser ke halaman Login Google...');
        await onGoogleRedirectLogin();
      } catch (err) {
        setLoginIsError(true);
        setLoginMessage(
          err instanceof Error
            ? err.message
            : 'Gagal mengalihkan ke halaman Login Google.'
        );
        setAuthLoading(false);
      }
    }
  };

  const handleContentImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const compressed = compressImageToDataUrl(img, 720, 0.84);
        setContentImageUrl(compressed);
        onToast('Gambar berhasil diunggah & dikompres otomatis!');
      };
      img.onerror = () => {
        onToast('File gambar tidak didukung atau rusak.');
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRecommendAiTopics = async () => {
    try {
      setAiLoadingTopics(true);
      const res = await fetch('/api/ai/recommend-topics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche: aiNiche }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal memuat rekomendasi topik.');
      }
      if (Array.isArray(data.topics)) {
        setAiSuggestions(data.topics);
        onToast('5 Ide Artikel High-CPC AdSense berhasil direkomendasikan!');
      }
    } catch (err) {
      onToast(
        err instanceof Error ? err.message : 'Gagal menghubungi AI Generator.'
      );
    } finally {
      setAiLoadingTopics(false);
    }
  };

  const handleGenerateAiArticle = async (customTopic?: AiTopicSuggestion) => {
    const topicToUse =
      customTopic?.title ||
      aiTopicInput.trim() ||
      contentTitle.trim() ||
      'Strategi Pembelajaran PJOK Mendalam & Aplikasi AI Terbaik untuk Guru Kurikulum Merdeka';
    const categoryToUse =
      customTopic?.category || contentCategory.trim() || 'EduTech & AI';
    const keywordToUse =
      customTopic?.targetKeyword ||
      aiKeywordInput.trim() ||
      'aplikasi AI guru PJOK, modul ajar kurikulum merdeka, media pembelajaran interaktif';

    try {
      setAiLoadingArticle(true);
      onToast('Sedang menyusun artikel SEO panjang ramah Google AdSense...');
      const res = await fetch('/api/ai/generate-seo-article', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicToUse,
          category: categoryToUse,
          targetKeyword: keywordToUse,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Gagal men-generate artikel SEO.');
      }
      if (data.article) {
        const art = data.article;
        setContentTitle(art.title || topicToUse);
        setContentCategory(art.category || categoryToUse);
        setContentSummary(art.summary || '');
        setContentBody(art.body || '');
        if (!contentImageUrl.trim()) {
          setContentImageUrl(
            buildSvgThumb(
              (art.category || categoryToUse).toUpperCase().slice(0, 22),
              (art.title || topicToUse).slice(0, 28),
              'Artikel SEO & High-CPC Google AdSense',
              '#38bdf8',
              '#10b981'
            )
          );
        }
        setAiLastResultMeta({
          seoScore: art.seoScore || 96,
          seoKeywords: Array.isArray(art.seoKeywords) ? art.seoKeywords : [],
          monetizationTip: art.monetizationTip || '',
        });
        onToast('Artikel SEO High-CPC selesai dibuat! Klik "Simpan Konten" untuk mempublikasikan.');
      }
    } catch (err) {
      onToast(
        err instanceof Error ? err.message : 'Gagal membuat artikel AI.'
      );
    } finally {
      setAiLoadingArticle(false);
    }
  };

  const handleSaveAdsense = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(
      {
        ...siteSettings,
        adsense: {
          ...adsenseForm,
          publisherId: adsenseForm.publisherId.trim(),
          headerSlotId: adsenseForm.headerSlotId.trim(),
          inArticleSlotId: adsenseForm.inArticleSlotId.trim(),
          footerSlotId: adsenseForm.footerSlotId.trim(),
        },
      },
      'Pengaturan Google AdSense berhasil disimpan ke Firebase!'
    );
  };

  // Menu Bar Handlers
  const handleMenuSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuLabel.trim()) return;
    if (menuType === 'link') {
      if (!menuUrl.trim()) {
        onToast('Masukkan URL tujuan untuk menu bertipe Link!');
        return;
      }
      if (!normalizeLink(menuUrl)) {
        onToast('Format URL tidak valid atau tidak aman. Gunakan https://...');
        return;
      }
    }
    const updated = upsertMenuItem(
      menuItems,
      {
        label: menuLabel,
        type: menuType,
        page: menuPage,
        url: menuUrl,
        openInNewTab: menuNewTab,
        enabled: menuEnabled,
      },
      menuEditId || undefined
    );
    setMenuItems(updated);
    onSaveSettings(
      {
        ...siteSettings,
        menuItems: updated,
      },
      menuEditId ? 'Item Menu Bar diperbarui!' : 'Menu baru ditambahkan ke Menu Bar!'
    );
    resetMenuForm();
  };

  const handleEditMenu = (item: MenuItemConfig) => {
    setMenuEditId(item.id);
    setMenuLabel(item.label);
    setMenuType(item.type);
    setMenuPage(item.page || 'home');
    setMenuUrl(item.url || '');
    setMenuNewTab(Boolean(item.openInNewTab));
    setMenuEnabled(item.enabled !== false);
  };

  const handleMoveMenu = (id: string, dir: 'up' | 'down') => {
    const updated = moveMenuItem(menuItems, id, dir);
    setMenuItems(updated);
    onSaveSettings(
      {
        ...siteSettings,
        menuItems: updated,
      },
      'Urutan Menu Bar diperbarui!'
    );
  };

  const handleToggleMenuEnabled = (item: MenuItemConfig) => {
    const updated = upsertMenuItem(
      menuItems,
      {
        ...item,
        enabled: !item.enabled,
      },
      item.id
    );
    setMenuItems(updated);
    onSaveSettings(
      {
        ...siteSettings,
        menuItems: updated,
      },
      !item.enabled ? `Menu ${item.label} diaktifkan` : `Menu ${item.label} disembunyikan`
    );
  };

  const handleDeleteMenu = (id: string) => {
    const updated = removeMenuItem(menuItems, id);
    setMenuItems(updated);
    onSaveSettings(
      {
        ...siteSettings,
        menuItems: updated,
      },
      'Item menu dihapus!'
    );
    if (menuEditId === id) resetMenuForm();
  };

  const handleResetDefaultMenu = () => {
    const defaults = DEFAULT_MENU_ITEMS.map((item) => ({ ...item }));
    setMenuItems(defaults);
    onSaveSettings(
      {
        ...siteSettings,
        menuItems: defaults,
      },
      'Menu Bar dikembalikan ke pengaturan awal!'
    );
    resetMenuForm();
  };

  // Digital Works Handlers
  const handleWorkCategoryChange = (nextKey: DigitalWorkCategory) => {
    setWorkCategoryKey(nextKey);
    if (!workEditId) {
      const meta = DIGITAL_WORK_CATEGORIES.find((c) => c.key === nextKey);
      if (meta) {
        setWorkCategoryLabel(meta.label);
        setWorkBadge(meta.defaultBadge);
        setWorkCtaLabel(meta.defaultCta);
        setWorkAccent(meta.defaultAccent);
      }
    }
  };

  const handleWorkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workTitle.trim()) {
      onToast('Masukkan judul karya terlebih dahulu.');
      return;
    }
    const safeUrl = normalizeLink(workUrl);
    if (!safeUrl || (!safeUrl.startsWith('https://') && !safeUrl.startsWith('http://'))) {
      onToast('Masukkan URL tautan yang valid (awali dengan https://...).');
      return;
    }
    if (!workEditId && worksList.length >= MAX_DIGITAL_WORKS) {
      onToast(`Maksimal ${MAX_DIGITAL_WORKS} tautan karya digital.`);
      return;
    }
    const updated = upsertDigitalWorkItem(
      worksList,
      {
        categoryKey: workCategoryKey,
        categoryLabel: workCategoryLabel,
        title: workTitle,
        badge: workBadge,
        description: workDescription,
        url: safeUrl,
        ctaLabel: workCtaLabel,
        accent: workAccent,
      },
      workEditId || undefined
    );
    setWorksList(updated);
    onSaveSettings(
      {
        ...siteSettings,
        digitalWorks: updated,
      },
      workEditId
        ? 'Karya digital berhasil diperbarui!'
        : 'Karya digital baru berhasil ditambahkan!'
    );
    resetWorkForm();
  };

  const handleEditWork = (work: DigitalWorkItem) => {
    setWorkEditId(work.id);
    setWorkTitle(work.title);
    setWorkCategoryKey(work.categoryKey);
    setWorkCategoryLabel(work.categoryLabel);
    setWorkBadge(work.badge);
    setWorkUrl(work.url);
    setWorkCtaLabel(work.ctaLabel);
    setWorkAccent(work.accent);
    setWorkDescription(work.description);
    setConfirmDeleteWorkId('');
    setConfirmResetWorks(false);
    document
      .getElementById('digitalWorksForm')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleMoveWork = (id: string, dir: 'up' | 'down') => {
    const updated = moveDigitalWorkItem(worksList, id, dir);
    setWorksList(updated);
    onSaveSettings(
      {
        ...siteSettings,
        digitalWorks: updated,
      },
      'Urutan karya digital diperbarui!'
    );
  };

  const handleDeleteWork = (id: string) => {
    const updated = removeDigitalWorkItem(worksList, id);
    setWorksList(updated);
    setConfirmDeleteWorkId('');
    onSaveSettings(
      {
        ...siteSettings,
        digitalWorks: updated,
      },
      'Karya digital berhasil dihapus!'
    );
    if (workEditId === id) resetWorkForm();
  };

  const handleResetDefaultWorks = () => {
    const defaults = DIGITAL_WORKS_CATALOG.map((w) => ({ ...w }));
    setWorksList(defaults);
    setConfirmResetWorks(false);
    onSaveSettings(
      {
        ...siteSettings,
        digitalWorks: defaults,
      },
      `Daftar karya digital dikembalikan ke ${defaults.length} tautan default!`
    );
    resetWorkForm();
  };

  // Backup Export / Import & Firebase RTDB Recovery Handlers
  const handleExportBackup = () => {
    const payload = buildFullBackupPayload({
      siteSettings,
      articles,
      portfolio,
      vaultItems,
      source: 'json-export',
    });
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ari-sensei-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onToast('Backup JSON lengkap (CMS + Brankas Data) berhasil diunduh!');
  };

  const handleImportBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = JSON.parse(String(reader.result || '{}'));
        const parsed = parseBackupPayload(raw);
        if (!parsed.valid) {
          onToast(parsed.error || 'Format backup JSON tidak valid.');
          return;
        }
        if (onImportAllData) {
          onImportAllData({
            siteSettings: parsed.siteSettings,
            articles: parsed.articles,
            portfolio: parsed.portfolio,
            vaultItems: parsed.vaultItems,
          });
        }
      } catch {
        onToast('File JSON tidak valid!');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveRtdbConfig = () => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbUrlInput(cleanUrl);
    onSaveSettings(
      {
        ...siteSettings,
        rtdbConfig: {
          databaseUrl: cleanUrl,
          autoSync: rtdbAutoSync,
          lastBackupAt: siteSettings.rtdbConfig?.lastBackupAt || '',
        },
      },
      'Konfigurasi URL Firebase Realtime Database disimpan!'
    );
  };

  const handlePushBackupToRtdb = async () => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbBusy(true);
    setRtdbStatusMsg('Mengirim snapshot cadangan lengkap ke Firebase RTDB...');
    const payload = buildFullBackupPayload({
      siteSettings: {
        ...siteSettings,
        rtdbConfig: {
          databaseUrl: cleanUrl,
          autoSync: rtdbAutoSync,
          lastBackupAt: new Date().toISOString(),
        },
      },
      articles,
      portfolio,
      vaultItems,
      source: 'rtdb-manual-backup',
    });

    const result = await pushBackupToRtdb(cleanUrl, payload);
    setRtdbBusy(false);

    if (result.ok) {
      onSaveSettings({
        ...siteSettings,
        rtdbConfig: {
          databaseUrl: cleanUrl,
          autoSync: rtdbAutoSync,
          lastBackupAt: result.savedAt,
        },
      });
      setRtdbStatusMsg(
        `✅ Backup berhasil disimpan ke Firebase RTDB (${result.snapshotId}).`
      );
      onToast('Backup lengkap berhasil dikirim ke Firebase RTDB!');
      const listRes = await listRtdbSnapshots(cleanUrl);
      if (listRes.ok) {
        setRtdbSnapshots(listRes.snapshots);
      }
    } else {
      setRtdbStatusMsg(`⚠️ ${result.error || 'Gagal backup ke Firebase RTDB.'}`);
      onToast(result.error || 'Gagal backup ke Firebase RTDB.');
    }
  };

  const handleLoadRtdbSnapshots = async () => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbBusy(true);
    setRtdbStatusMsg('Memuat daftar snapshot cadangan dari Firebase RTDB...');
    const res = await listRtdbSnapshots(cleanUrl);
    setRtdbBusy(false);
    if (res.ok) {
      setRtdbSnapshots(res.snapshots);
      setRtdbStatusMsg(
        res.snapshots.length > 0
          ? `✅ Ditemukan ${res.snapshots.length} titik pemulihan (snapshot) di RTDB.`
          : 'Belum ada snapshot riwayat tersimpan di RTDB.'
      );
    } else {
      setRtdbStatusMsg(`⚠️ ${res.error || 'Gagal memuat daftar snapshot.'}`);
      onToast(res.error || 'Gagal memuat daftar snapshot.');
    }
  };

  const handleRestoreLatestFromRtdb = async () => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbBusy(true);
    setRtdbStatusMsg('Mengambil backup terbaru dari Firebase RTDB...');
    const res = await fetchLatestBackupFromRtdb(cleanUrl);
    setRtdbBusy(false);
    if (!res.ok) {
      setRtdbStatusMsg(`⚠️ ${res.error || 'Gagal memulihkan dari RTDB.'}`);
      onToast(res.error || 'Gagal memulihkan dari RTDB.');
      return;
    }
    const parsed = parseBackupPayload(res.data);
    if (!parsed.valid) {
      setRtdbStatusMsg(`⚠️ ${parsed.error || 'Data RTDB tidak valid.'}`);
      onToast(parsed.error || 'Data RTDB tidak valid.');
      return;
    }
    if (onImportAllData) {
      onImportAllData({
        siteSettings: parsed.siteSettings,
        articles: parsed.articles,
        portfolio: parsed.portfolio,
        vaultItems: parsed.vaultItems,
      });
    }
    setRtdbStatusMsg(
      `✅ Data berhasil dipulihkan dari backup terbaru RTDB (${
        parsed.exportedAt
          ? new Date(parsed.exportedAt).toLocaleString('id-ID')
          : 'Terbaru'
      }).`
    );
  };

  const handleRestoreSnapshotById = async (snapshotId: string) => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbBusy(true);
    setRtdbStatusMsg(`Memulihkan snapshot ${snapshotId}...`);
    const res = await fetchRtdbSnapshotById(cleanUrl, snapshotId);
    setRtdbBusy(false);
    if (!res.ok) {
      setRtdbStatusMsg(`⚠️ ${res.error || 'Gagal mengunduh snapshot.'}`);
      onToast(res.error || 'Gagal mengunduh snapshot.');
      return;
    }
    const parsed = parseBackupPayload(res.data);
    if (!parsed.valid) {
      setRtdbStatusMsg(`⚠️ ${parsed.error || 'Format snapshot tidak valid.'}`);
      return;
    }
    if (onImportAllData) {
      onImportAllData({
        siteSettings: parsed.siteSettings,
        articles: parsed.articles,
        portfolio: parsed.portfolio,
        vaultItems: parsed.vaultItems,
      });
    }
    setRtdbStatusMsg(`✅ Snapshot ${snapshotId} berhasil dipulihkan ke CMS!`);
  };

  const handleDeleteRtdbSnapshotItem = async (snapshotId: string) => {
    const cleanUrl =
      normalizeRtdbUrl(rtdbUrlInput) || DEFAULT_RTDB_CONFIG.databaseUrl;
    setRtdbBusy(true);
    const res = await deleteRtdbSnapshot(cleanUrl, snapshotId);
    setRtdbBusy(false);
    if (res.ok) {
      setRtdbSnapshots((prev) => prev.filter((s) => s.id !== snapshotId));
      onToast('Snapshot RTDB dihapus.');
    } else {
      onToast(res.error || 'Gagal menghapus snapshot RTDB.');
    }
  };

  const handleVaultFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setVaultFileName(file.name);
    setVaultMimeType(file.type || 'application/octet-stream');
    if (!vaultTitle.trim()) {
      setVaultTitle(file.name.replace(/\.[^.]+$/, ''));
    }

    if (file.type.startsWith('image/')) {
      setVaultKind('photo');
      if (vaultCategory === 'Dokumen Sekolah') {
        setVaultCategory('Foto & Visual');
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const compressed = compressImageToDataUrl(img, 960, 0.84);
          setVaultDataUrl(compressed);
          setVaultSizeBytes(compressed.length);
          onToast('Foto berhasil dikompresi & siap disimpan ke Brankas!');
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    } else {
      setVaultKind('document');
      if (file.size > 520 * 1024) {
        onToast(
          'Ukuran dokumen > 520 KB! Untuk file besar, unggah ke Google Drive lalu tempel link URL-nya di kolom Tautan/Data.'
        );
        setVaultSizeBytes(file.size);
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUri = String(reader.result || '');
        setVaultDataUrl(dataUri);
        setVaultSizeBytes(file.size);
        onToast(`Dokumen "${file.name}" siap disimpan ke Brankas!`);
      };
      reader.readAsDataURL(file);
    }
    e.target.value = '';
  };

  const handleVaultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultTitle.trim()) {
      onToast('Judul dokumen / foto wajib diisi!');
      return;
    }
    onSaveVaultItem(
      {
        title: vaultTitle.trim(),
        kind: vaultKind,
        category: vaultCategory.trim() || 'Arsip',
        fileName: vaultFileName.trim(),
        mimeType: vaultMimeType.trim(),
        sizeBytes: vaultSizeBytes,
        dataUrl: vaultDataUrl.trim(),
        notes: vaultNotes.trim(),
      },
      vaultEditId || undefined
    );
    resetVaultForm();
    onToast(
      vaultEditId
        ? 'Berkas di Brankas berhasil diperbarui!'
        : 'Berkas berhasil disimpan ke Brankas Data!'
    );
  };

  const handleEditVaultItem = (item: VaultItem) => {
    setVaultEditId(item.id);
    setVaultTitle(item.title);
    setVaultKind(item.kind);
    setVaultCategory(item.category || 'Arsip');
    setVaultFileName(item.fileName || '');
    setVaultMimeType(item.mimeType || '');
    setVaultSizeBytes(item.sizeBytes || 0);
    setVaultDataUrl(item.dataUrl || '');
    setVaultNotes(item.notes || '');
  };

  const handleDownloadVaultItem = (item: VaultItem) => {
    const rawSrc = (item.dataUrl || '').trim();
    if (rawSrc) {
      const safeHref = sanitizeVaultHref(rawSrc);
      if (!safeHref) {
        onToast('Tautan atau format berkas tidak valid/tidak aman.');
        return;
      }
      if (safeHref.startsWith('data:')) {
        const a = document.createElement('a');
        a.href = safeHref;
        a.download = item.fileName || `${item.title || 'dokumen'}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        onToast(`Mengunduh ${item.fileName || item.title}...`);
        return;
      }
      const a = document.createElement('a');
      a.href = safeHref;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    const textContent = `${item.title}\nKategori: ${item.category}\n\n${item.notes || ''}`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.fileName || `${item.title || 'catatan'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onToast('Catatan berhasil diunduh sebagai file .txt!');
  };

  const commitHeroTransformNow = (
    nextScale: number,
    nextOffsetY: number,
    nextOffsetX: number,
    nextLocked: boolean,
    toastMsg?: string
  ) => {
    if (sliderCommitTimerRef.current) {
      window.clearTimeout(sliderCommitTimerRef.current);
      sliderCommitTimerRef.current = null;
    }
    pendingHeroTransformRef.current = null;
    isDraggingHeroRef.current = false;
    onSaveSettings(
      {
        ...siteSettings,
        heroTransform: {
          scale: nextScale,
          offsetY: nextOffsetY,
          offsetX: nextOffsetX,
          locked: nextLocked,
        },
        photos: draftPhotosRef.current,
      },
      toastMsg
    );
  };

  const scheduleHeroTransformSave = (
    nextScale: number,
    nextOffsetY: number,
    nextOffsetX: number,
    nextLocked: boolean = heroLocked
  ) => {
    isDraggingHeroRef.current = true;
    pendingHeroTransformRef.current = {
      scale: nextScale,
      offsetY: nextOffsetY,
      offsetX: nextOffsetX,
      locked: nextLocked,
    };
    if (sliderCommitTimerRef.current) {
      window.clearTimeout(sliderCommitTimerRef.current);
    }
    sliderCommitTimerRef.current = window.setTimeout(() => {
      commitHeroTransformNow(nextScale, nextOffsetY, nextOffsetX, nextLocked);
    }, 180);
  };

  const flushHeroTransformSave = () => {
    if (pendingHeroTransformRef.current) {
      const pending = pendingHeroTransformRef.current;
      commitHeroTransformNow(pending.scale, pending.offsetY, pending.offsetX, pending.locked);
    } else {
      isDraggingHeroRef.current = false;
    }
  };

  const processHeroImage = (img: HTMLImageElement, removeBg: boolean, threshold: number) => {
    const resultUrl = removeBg
      ? removeWhiteBgFromEdges(img, threshold)
      : compressImageToDataUrl(img, 760, 0.85);
    const nextPhotos = { ...draftPhotosRef.current, hero: resultUrl };
    setDraftPhotos(nextPhotos);
    setUrlInputs((prev) => ({ ...prev, hero: '' }));
    onSaveSettings(
      {
        ...siteSettings,
        heroTransform: {
          scale: heroScale,
          offsetY: heroOffsetY,
          offsetX: heroOffsetX,
          locked: heroLocked,
        },
        photos: nextPhotos,
      },
      "Slot 1 siap! Klik 'Simpan Semua Foto' untuk menyimpan."
    );
  };

  const handleHeroFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      rawHeroImageRef.current = img;
      processHeroImage(img, autoRemoveBg, bgThreshold);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      onToast('Gagal membaca file foto utama.');
    };
    img.src = objectUrl;
    e.target.value = '';
  };

  const handleOtherFileChange = (
    key: Exclude<keyof PhotoConfig, 'hero'>,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const dataUrl = compressImageToDataUrl(img, 500, 0.82);
      const updated = { ...draftPhotosRef.current, [key]: dataUrl };
      setDraftPhotos(updated);
      setUrlInputs((prev) => ({ ...prev, [key]: '' }));
      onSaveSettings(
        {
          ...siteSettings,
          heroTransform: {
            scale: heroScale,
            offsetY: heroOffsetY,
            offsetX: heroOffsetX,
            locked: heroLocked,
          },
          photos: updated,
        },
        "Foto berhasil dimuat! Klik 'Simpan Semua Foto'."
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      onToast('Gagal membaca file foto.');
    };
    img.src = objectUrl;
    e.target.value = '';
  };

  const handleClearPhotoSlot = (key: keyof PhotoConfig) => {
    if (key === 'hero') {
      rawHeroImageRef.current = null;
    }
    const updated = { ...draftPhotosRef.current, [key]: '' };
    setDraftPhotos(updated);
    setUrlInputs((prev) => ({ ...prev, [key]: '' }));
    onSaveSettings(
      {
        ...siteSettings,
        heroTransform: {
          scale: heroScale,
          offsetY: heroOffsetY,
          offsetX: heroOffsetX,
          locked: heroLocked,
        },
        photos: updated,
      },
      'Slot foto dikosongkan.'
    );
  };

  const handleSaveAllPhotos = () => {
    const mergedPhotos: PhotoConfig = { ...draftPhotosRef.current };
    (['hero', 'avatar', 'writerCard', 'gallery1', 'gallery2', 'aboutPhoto'] as const).forEach(
      (key) => {
        const trimmed = (urlInputs[key] || '').trim();
        if (trimmed) {
          mergedPhotos[key] = trimmed;
        }
      }
    );
    setDraftPhotos(mergedPhotos);
    pendingHeroTransformRef.current = null;
    isDraggingHeroRef.current = false;
    onSaveSettings(
      {
        ...siteSettings,
        heroTransform: {
          scale: heroScale,
          offsetY: heroOffsetY,
          offsetX: heroOffsetX,
          locked: heroLocked,
        },
        photos: mergedPhotos,
      },
      'Semua foto & posisi SLOT 1 berhasil disimpan!'
    );
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(
      {
        ...siteSettings,
        fullName: profileForm.fullName.trim(),
        degreeName: profileForm.degreeName.trim(),
        brandAlias: profileForm.brandAlias.trim(),
        handle: profileForm.handle.trim(),
        subtitle: profileForm.subtitle.trim(),
        roleLine: profileForm.roleLine.trim(),
        bioShort: profileForm.bioShort.trim(),
        introBio: profileForm.introBio.trim(),
        aboutBio: profileForm.aboutBio.trim(),
        tagline: profileForm.tagline.trim(),
      },
      'Profil & About berhasil disimpan!'
    );
  };

  const handleSocialsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(
      {
        ...siteSettings,
        socials: {
          instagram: socialsForm.instagram.trim(),
          facebook: socialsForm.facebook.trim(),
          youtube: socialsForm.youtube.trim(),
          tiktok: socialsForm.tiktok.trim(),
          lynkid: socialsForm.lynkid.trim(),
          whatsapp: socialsForm.whatsapp.trim(),
          email: socialsForm.email.trim(),
        },
      },
      'Semua tautan medsos berhasil diperbarui!'
    );
  };

  const handleContentSubmit = (kind: 'articles' | 'portfolio', e: React.FormEvent) => {
    e.preventDefault();
    if (!contentTitle.trim()) return;
    onSaveContent(
      kind,
      {
        title: contentTitle.trim(),
        category: contentCategory.trim(),
        summary: contentSummary.trim(),
        imageUrl: contentImageUrl.trim(),
        body: contentBody.trim(),
        published: contentPublished === 'true',
      },
      editId || undefined
    );
    resetContentForm();
    onToast('Konten disimpan');
  };

  const handleEditContentItem = (item: ContentItem) => {
    setEditId(item.id);
    setContentTitle(item.title || '');
    setContentCategory(item.category || '');
    setContentSummary(item.summary || '');
    setContentImageUrl(item.imageUrl || '');
    setContentBody(item.body || '');
    setContentPublished(String(item.published === true));
  };

  const currentKind: 'articles' | 'portfolio' =
    activeTab === 'portfolio' ? 'portfolio' : 'articles';
  const currentList = currentKind === 'articles' ? articles : portfolio;

  const pageLabels: Record<PageName | 'contact', string> = {
    home: 'Halaman HOME (Beranda Bento)',
    about: 'Halaman ABOUT (Profil & Keahlian)',
    writer: 'Halaman WRITER (Artikel & Literasi)',
    design: 'Halaman DESIGN (Galeri Portofolio)',
    learning: 'Halaman BELAJAR (Pusat Edukasi)',
    products: 'Halaman KARYA (Produk Digital)',
    privacy: 'Halaman PRIVACY POLICY (Kebijakan Privasi AdSense)',
    terms: 'Halaman TERMS OF SERVICE (Ketentuan Layanan)',
    disclaimer: 'Halaman DISCLAIMER (Sanggahan Editorial)',
    contact: 'Bagian CONTACT (Let’s Connect Bawah)',
  };

  const adsenseReadiness = evaluateAdSenseReadiness(siteSettings, articles, portfolio);

  return (
    <>
      <div
        id="admin"
        className="fixed inset-0 z-50 bg-gradient-to-br from-[#060e17] to-[#0f2233] text-white overflow-y-auto p-4 sm:p-6"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-200/20 pb-4">
            <div>
              <div className="text-[10px] tracking-[0.25em] text-sky-300">
                PERSONAL DIGITAL ECOSYSTEM · FIREBASE CLOUD
              </div>
              <h1 className="font-grotesk text-xl font-extrabold tracking-wider">
                ARI SENSEI CMS STUDIO
              </h1>
            </div>
            <div className="flex items-center gap-2">
              {firebaseUserEmail && (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-bold text-emerald-300">
                  ● {firebaseUserEmail}
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-sky-300/30 text-xs font-semibold cursor-pointer"
              >
                ← LIHAT WEBSITE
              </button>
              {isAdmin && (
                <button
                  type="button"
                  id="signOutBtn"
                  onClick={onLogout}
                  className="px-4 py-2 rounded-xl bg-rose-900/60 hover:bg-rose-800 border border-rose-400/40 text-xs font-semibold cursor-pointer"
                >
                  LOGOUT
                </button>
              )}
            </div>
          </div>

          {!isAdmin ? (
            <div
              id="loginBox"
              className="max-w-md mx-auto mt-10 bg-[#0a1724] border border-sky-200/20 rounded-3xl p-6 shadow-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold tracking-wider mb-3">
                ● FIREBASE FIRESTORE &amp; GOOGLE AUTH TERHUBUNG
              </div>
              <h2 className="font-grotesk text-lg font-bold mb-1">
                Login Administrator (Gmail)
              </h2>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Masuk menggunakan akun Google Administrator yang terdaftar agar setiap perubahan artikel, foto, menu bar, dan pengaturan AdSense tersimpan langsung di Cloud Firebase Firestore.
              </p>
              <div className="space-y-3">
                <button
                  type="button"
                  id="googleLoginBtn"
                  disabled={authLoading}
                  onClick={handleGoogleLogin}
                  className="w-full py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs tracking-wider transition flex items-center justify-center gap-2.5 shadow-lg cursor-pointer disabled:opacity-60"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  {authLoading
                    ? 'MENGHUBUNGKAN AKUN GOOGLE...'
                    : 'LOGIN DENGAN AKUN GOOGLE (GMAIL)'}
                </button>

                {onGoogleRedirectLogin && (
                  <button
                    type="button"
                    id="googleRedirectLoginBtn"
                    disabled={authLoading}
                    onClick={handleGoogleRedirectLogin}
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-sky-200 font-semibold text-[11px] tracking-wide transition cursor-pointer disabled:opacity-60"
                  >
                    Popup tidak muncul? Login via Halaman Google →
                  </button>
                )}

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink mx-3 text-[10px] text-slate-400 uppercase tracking-widest">
                    Atau Email &amp; Password Admin
                  </span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11px] text-sky-200 mb-1">
                    Email Admin
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan email admin"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-[11px] text-sky-200 mb-1">
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password (jika menggunakan login email)"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white outline-none focus:border-sky-400"
                  />
                </div>
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleEmailLogin}
                  className="w-full py-2.5 rounded-xl bg-sky-300/20 hover:bg-sky-300/30 border border-sky-300/40 text-sky-100 font-extrabold text-xs tracking-wider transition cursor-pointer"
                >
                  LOGIN EMAIL &amp; PASSWORD
                </button>
              </div>
              <div
                id="loginMessage"
                className={
                  loginIsError
                    ? 'mt-4 rounded-xl border border-rose-400/40 bg-rose-500/15 p-3 text-xs text-rose-100 leading-relaxed space-y-2'
                    : 'mt-3 text-xs text-slate-400 leading-relaxed'
                }
              >
                <p>{loginMessage}</p>
                {loginIsError && /authorized domains|belum terdaftar di firebase/i.test(loginMessage) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const host = window.location.hostname;
                        navigator.clipboard
                          ?.writeText(host)
                          .then(() => onToast(`Domain "${host}" disalin!`))
                          .catch(() => onToast(`Salin manual: ${host}`));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-bold text-white cursor-pointer"
                    >
                      Salin Domain: {typeof window !== 'undefined' ? window.location.hostname : ''}
                    </button>
                    <a
                      href="https://console.firebase.google.com/project/gen-lang-client-0621748726/authentication/settings"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-[11px] font-bold text-white"
                    >
                      Buka Firebase Authorized Domains ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div id="dashboard" className="grid grid-cols-1 md:grid-cols-[235px_1fr] gap-5 mt-6">
              <aside className="bg-[#0a1724] border border-sky-200/20 rounded-2xl p-4 h-max flex flex-wrap md:flex-col gap-2">
                {(
                  [
                    { key: 'overview', label: '▦ Overview & Backup' },
                    { key: 'works', label: '🚀 Karya & Link Digital' },
                    { key: 'vault', label: '🗄️ Brankas Data & Backup' },
                    { key: 'articles', label: '✨ AI Artikel & SEO Cuan' },
                    { key: 'portfolio', label: '✧ Portofolio & Upload' },
                    { key: 'adsense', label: '💰 Google AdSense & Cuan' },
                    { key: 'menubar', label: '🧭 Menu Bar & Link' },
                    { key: 'photos', label: '📷 Kelola 6 Foto Home' },
                    { key: 'profile', label: '👤 Profil & About' },
                    { key: 'socials', label: '🔗 Medsos & Kontak' },
                  ] as Array<{ key: AdminTab; label: string }>
                ).map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    data-tab={t.key}
                    onClick={() => handleTabSwitch(t.key)}
                    className={`admin-tab text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                      activeTab === t.key
                        ? 'active bg-sky-500/25 border border-sky-400/35 text-white'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </aside>

              <section
                id="adminPanel"
                className="min-w-0 max-w-full bg-[#0a1724] border border-sky-200/20 rounded-2xl p-5 overflow-hidden"
              >
                {activeTab === 'overview' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="font-grotesk text-lg font-bold mb-1">
                          Dashboard Overview, Firebase Cloud &amp; Monetisasi AdSense
                        </h2>
                        <p className="text-xs text-slate-400">
                          Seluruh konten tersinkronisasi dengan Firebase Firestore, RTDB Backup, dan siap dimonetisasi dengan Google AdSense.
                        </p>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-extrabold">
                        Skor Lolos AdSense: {adsenseReadiness.score}%
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-[#0f2334] border border-sky-200/15 rounded-2xl p-4">
                        <small className="text-slate-400 text-[11px]">Karya &amp; Link Digital</small>
                        <strong className="block text-2xl mt-1 text-emerald-400">
                          {worksList.length}
                        </strong>
                      </div>
                      <div className="bg-[#0f2334] border border-sky-200/15 rounded-2xl p-4">
                        <small className="text-slate-400 text-[11px]">Artikel SEO</small>
                        <strong className="block text-2xl mt-1">{articles.length}</strong>
                      </div>
                      <div className="bg-[#0f2334] border border-sky-200/15 rounded-2xl p-4">
                        <small className="text-slate-400 text-[11px]">Portofolio &amp; Brankas</small>
                        <strong className="block text-2xl mt-1 text-sky-300">
                          {portfolio.length + vaultItems.length}
                        </strong>
                      </div>
                      <div className="bg-[#0f2334] border border-sky-200/15 rounded-2xl p-4">
                        <small className="text-slate-400 text-[11px]">Database Cloud</small>
                        <strong className="block text-xs sm:text-sm mt-2 text-emerald-400">
                          {firebaseUserEmail ? 'FIREBASE CLOUD AKTIF' : 'FIREBASE + RTDB'}
                        </strong>
                      </div>
                    </div>

                    {/* Quick Action Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <button
                        type="button"
                        onClick={() => handleTabSwitch('works')}
                        className="p-4 rounded-2xl bg-[#06111c] hover:bg-[#0d1f31] border border-amber-400/40 text-left transition cursor-pointer"
                      >
                        <div className="text-xs font-extrabold text-amber-300 mb-1">
                          🚀 Kelola Karya &amp; Link Digital ↗
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Tambah, edit, urutkan, atau hapus link Game PJOK, Portal, Prompt AI, Desain, &amp; Generator Modul.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabSwitch('articles')}
                        className="p-4 rounded-2xl bg-[#06111c] hover:bg-[#0d1f31] border border-sky-400/35 text-left transition cursor-pointer"
                      >
                        <div className="text-xs font-extrabold text-sky-300 mb-1">
                          ✨ Generator AI Artikel SEO &amp; Cuan ↗
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Buat artikel panjang High-CPC yang disukai Google AdSense + upload thumbnail langsung.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabSwitch('adsense')}
                        className="p-4 rounded-2xl bg-[#06111c] hover:bg-[#0d1f31] border border-emerald-400/35 text-left transition cursor-pointer"
                      >
                        <div className="text-xs font-extrabold text-emerald-300 mb-1">
                          💰 Pengaturan Google AdSense ↗
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Kelola Publisher ID (ca-pub-*), slot iklan, dan cek 100% syarat kelulusan AdSense.
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTabSwitch('menubar')}
                        className="p-4 rounded-2xl bg-[#06111c] hover:bg-[#0d1f31] border border-sky-400/25 text-left transition cursor-pointer"
                      >
                        <div className="text-xs font-extrabold text-sky-300 mb-1">
                          🧭 Atur Menu Bar &amp; Link ↗
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Ubah nama menu, tambah tombol link eksternal, dan atur buka di tab baru.
                        </p>
                      </button>
                    </div>

                    {/* Backup & Restore Box */}
                    <div className="bg-[#0f2334] border border-sky-200/15 rounded-2xl p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-sm">Backup Cepat Firebase RTDB &amp; File JSON</h3>
                          <p className="text-xs text-slate-300 leading-relaxed mt-0.5">
                            Terhubung ke RTDB: <code className="text-sky-300">{rtdbUrlInput}</code>
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          disabled={rtdbBusy}
                          onClick={handlePushBackupToRtdb}
                          className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          {rtdbBusy ? '⏳ Memproses...' : '☁️ Backup ke Firebase RTDB'}
                        </button>
                        <button
                          type="button"
                          onClick={handleExportBackup}
                          className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          ⬇ Export Backup (.JSON)
                        </button>
                        <label className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold cursor-pointer">
                          ⬆ Import Backup (.JSON)
                          <input
                            type="file"
                            accept="application/json"
                            onChange={handleImportBackupFile}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'vault' && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/35 text-cyan-300 text-[10px] font-extrabold tracking-wider uppercase mb-1">
                          🗄️ BRANKAS DATA PRIBADI &amp; PEMULIHAN BENCANA
                        </span>
                        <h2 className="font-grotesk text-lg font-bold">
                          Penyimpanan Dokumen, Foto, &amp; Backup Firebase RTDB
                        </h2>
                        <p className="text-xs text-slate-400 max-w-2xl mt-0.5">
                          Simpan dokumen penting, foto arsip, dan catatan secara aman. Anda dapat melihat pratinjau langsung, mengunduh file, mencadangkan seluruh isi CMS ke Firebase Realtime Database Anda, serta memulihkan data kapan saja.
                        </p>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-extrabold">
                        {vaultItems.length} Berkas Tersimpan
                      </span>
                    </div>

                    {/* BAGIAN 1: FIREBASE REALTIME DATABASE BACKUP & RESTORE */}
                    <div className="rounded-2xl bg-gradient-to-br from-cyan-950/60 via-[#0d2235] to-emerald-950/50 border border-cyan-400/35 p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-extrabold text-white font-grotesk">
                            ☁️ Firebase Realtime Database (RTDB) — Backup, Snapshot &amp; Pemulihan
                          </h3>
                          <p className="text-[11px] text-slate-300 mt-0.5">
                            Terhubung ke database pilihan Anda untuk cadangan darurat seluruh data CMS + Brankas.
                          </p>
                        </div>
                        {siteSettings.rtdbConfig?.lastBackupAt && (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-bold">
                            Backup Terakhir:{' '}
                            {new Date(siteSettings.rtdbConfig.lastBackupAt).toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2.5 items-end">
                        <div>
                          <label htmlFor="rtdbUrlInput" className="block text-[11px] font-bold text-cyan-200 mb-1">
                            URL Firebase Realtime Database
                          </label>
                          <input
                            id="rtdbUrlInput"
                            value={rtdbUrlInput}
                            onChange={(e) => setRtdbUrlInput(e.target.value)}
                            placeholder="https://portofolio-ari-sensei-default-rtdb.asia-southeast1.firebasedatabase.app"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-cyan-300/30 text-xs text-white font-mono"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleSaveRtdbConfig}
                          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold cursor-pointer whitespace-nowrap"
                        >
                          💾 Simpan URL RTDB
                        </button>
                      </div>

                      <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={rtdbAutoSync}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setRtdbAutoSync(checked);
                            onSaveSettings(
                              {
                                ...siteSettings,
                                rtdbConfig: {
                                  databaseUrl:
                                    normalizeRtdbUrl(rtdbUrlInput) ||
                                    DEFAULT_RTDB_CONFIG.databaseUrl,
                                  autoSync: checked,
                                  lastBackupAt: siteSettings.rtdbConfig?.lastBackupAt || '',
                                },
                              },
                              checked
                                ? 'Auto-Sync RTDB diaktifkan!'
                                : 'Auto-Sync RTDB dimatikan.'
                            );
                          }}
                          className="accent-cyan-400 w-4 h-4"
                        />
                        <span>Aktifkan Auto-Sync otomatis ke Firebase RTDB setiap ada perubahan data CMS/Brankas</span>
                      </label>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={rtdbBusy}
                          onClick={handlePushBackupToRtdb}
                          className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          {rtdbBusy ? '⏳ Memproses...' : '☁️ Backup Sekarang ke Firebase RTDB'}
                        </button>
                        <button
                          type="button"
                          disabled={rtdbBusy}
                          onClick={handleLoadRtdbSnapshots}
                          className="px-4 py-2 rounded-xl bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/35 text-cyan-200 text-xs font-bold cursor-pointer"
                        >
                          🔄 Muat Daftar Snapshot RTDB
                        </button>
                        <button
                          type="button"
                          disabled={rtdbBusy}
                          onClick={handleRestoreLatestFromRtdb}
                          className="px-4 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/35 text-amber-200 text-xs font-bold cursor-pointer"
                        >
                          📥 Pulihkan Data Terbaru dari RTDB
                        </button>
                        <button
                          type="button"
                          onClick={handleExportBackup}
                          className="px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          ⬇ Export Backup (.JSON)
                        </button>
                        <label className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold cursor-pointer">
                          ⬆ Import Backup (.JSON)
                          <input
                            type="file"
                            accept="application/json"
                            onChange={handleImportBackupFile}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {rtdbStatusMsg && (
                        <div className="rounded-xl bg-[#06111c]/90 border border-cyan-400/30 px-3.5 py-2.5 text-xs text-slate-200 leading-relaxed">
                          {rtdbStatusMsg}
                        </div>
                      )}

                      {rtdbSnapshots.length > 0 && (
                        <div className="space-y-2 pt-2 border-t border-cyan-400/20">
                          <div className="text-[11px] font-extrabold text-cyan-200 uppercase tracking-wider">
                            Riwayat Snapshot Pemulihan di Firebase RTDB ({rtdbSnapshots.length})
                          </div>
                          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                            {rtdbSnapshots.map((snap) => (
                              <div
                                key={snap.id}
                                className="rounded-xl bg-[#06111c]/85 border border-white/10 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-white truncate">
                                    {new Date(snap.exportedAt).toLocaleString('id-ID')} ·{' '}
                                    <span className="text-cyan-300">{snap.source}</span>
                                  </div>
                                  <div className="text-[11px] text-slate-400">
                                    {snap.articlesCount} Artikel · {snap.portfolioCount} Portofolio ·{' '}
                                    {snap.vaultCount} Berkas Brankas ({formatFileSize(snap.sizeBytes)})
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <button
                                    type="button"
                                    disabled={rtdbBusy}
                                    onClick={() => handleRestoreSnapshotById(snap.id)}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/35 text-emerald-200 text-[11px] font-bold cursor-pointer"
                                  >
                                    Pulihkan Snapshot Ini
                                  </button>
                                  <button
                                    type="button"
                                    disabled={rtdbBusy}
                                    onClick={() => handleDeleteRtdbSnapshotItem(snap.id)}
                                    className="px-2.5 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-700 text-[11px] font-semibold cursor-pointer"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* BAGIAN 2: FORM UNGGAH / TAMBAH DOKUMEN, FOTO, CATATAN */}
                    <form
                      id="vaultForm"
                      onSubmit={handleVaultSubmit}
                      className="rounded-2xl bg-[#0f2334]/80 border border-sky-200/20 p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-extrabold text-sky-300 uppercase tracking-wider">
                          {vaultEditId ? '✎ Edit Berkas Brankas' : '＋ Simpan Dokumen, Foto, atau Catatan Baru'}
                        </div>
                        {vaultEditId && (
                          <button
                            type="button"
                            onClick={resetVaultForm}
                            className="text-[11px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
                          >
                            Batal Edit
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="vault_title" className="block text-[11px] text-sky-200 mb-1">
                            Judul Dokumen / Foto
                          </label>
                          <input
                            id="vault_title"
                            required
                            maxLength={200}
                            value={vaultTitle}
                            onChange={(e) => setVaultTitle(e.target.value)}
                            placeholder="Contoh: SK Mengajar PJOK 2026 / Sertifikat"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="vault_kind" className="block text-[11px] text-sky-200 mb-1">
                            Jenis Berkas
                          </label>
                          <select
                            id="vault_kind"
                            value={vaultKind}
                            onChange={(e) => setVaultKind(e.target.value as VaultItemKind)}
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          >
                            <option value="document">📄 Dokumen (PDF / Word / Excel / TXT)</option>
                            <option value="photo">🖼️ Foto / Gambar</option>
                            <option value="note">📝 Catatan / Arsip Teks</option>
                            <option value="other">📦 Lainnya</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="vault_category" className="block text-[11px] text-sky-200 mb-1">
                            Kategori Arsip
                          </label>
                          <input
                            id="vault_category"
                            maxLength={80}
                            value={vaultCategory}
                            onChange={(e) => setVaultCategory(e.target.value)}
                            placeholder="Contoh: Dokumen Sekolah, Foto Kegiatan"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl bg-[#06111c] border border-sky-300/20 p-3.5">
                        <div>
                          <label htmlFor="vaultFileUpload" className="block text-[11px] font-bold text-emerald-300 mb-1">
                            1. Unggah File Langsung (Foto Otomatis Dikompres / Dokumen ≤ 520 KB)
                          </label>
                          <input
                            id="vaultFileUpload"
                            type="file"
                            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.json"
                            onChange={handleVaultFileUpload}
                            className="block w-full text-[11px] text-slate-300 file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-emerald-400 file:text-slate-950 hover:file:bg-emerald-300 file:cursor-pointer"
                          />
                          {vaultFileName && (
                            <p className="text-[10.5px] text-sky-300 mt-1.5">
                              File terpilih: <strong>{vaultFileName}</strong> ({formatFileSize(vaultSizeBytes)})
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="vault_dataUrl" className="block text-[11px] font-bold text-sky-200 mb-1">
                            2. Atau Tempel Link URL Dokumen / Foto (Google Drive, CDN, dll)
                          </label>
                          <input
                            id="vault_dataUrl"
                            value={vaultDataUrl}
                            onChange={(e) => setVaultDataUrl(e.target.value)}
                            placeholder="https://drive.google.com/... atau otomatis terisi saat upload"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="vault_notes" className="block text-[11px] text-sky-200 mb-1">
                          Catatan / Isi Dokumen Singkat
                        </label>
                        <textarea
                          id="vault_notes"
                          rows={3}
                          value={vaultNotes}
                          onChange={(e) => setVaultNotes(e.target.value)}
                          placeholder="Tulis deskripsi dokumen, nomor surat, atau catatan penting agar mudah dicari saat dibutuhkan..."
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          {vaultEditId ? '💾 Perbarui Berkas Brankas' : '🗄️ Simpan ke Brankas Data'}
                        </button>
                        <button
                          type="button"
                          onClick={resetVaultForm}
                          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
                        >
                          Kosongkan
                        </button>
                      </div>
                    </form>

                    {/* BAGIAN 3: DAFTAR & PENCARIAN BERKAS BRANKAS */}
                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {(
                            [
                              { id: 'all', label: 'Semua' },
                              { id: 'document', label: '📄 Dokumen' },
                              { id: 'photo', label: '🖼️ Foto' },
                              { id: 'note', label: '📝 Catatan' },
                              { id: 'other', label: '📦 Lainnya' },
                            ] as const
                          ).map((f) => (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => setVaultFilterKind(f.id)}
                              className={`px-3 py-1.5 rounded-full text-[11px] font-bold border cursor-pointer transition ${
                                vaultFilterKind === f.id
                                  ? 'bg-sky-500 text-white border-sky-500'
                                  : 'bg-[#06111c] border-sky-200/20 text-slate-300 hover:border-sky-400'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>
                        <input
                          type="search"
                          value={vaultSearch}
                          onChange={(e) => setVaultSearch(e.target.value)}
                          placeholder="Cari nama berkas, kategori, atau catatan..."
                          aria-label="Cari berkas brankas"
                          className="w-full sm:w-64 px-3.5 py-2 rounded-full bg-[#06111c] border border-sky-200/25 text-xs text-white outline-none focus:border-sky-400"
                        />
                      </div>

                      <div id="vaultList" className="space-y-2.5">
                        {filterVaultItems(vaultItems, vaultFilterKind, vaultSearch).length > 0 ? (
                          filterVaultItems(vaultItems, vaultFilterKind, vaultSearch).map((item) => {
                            const isPhoto =
                              item.kind === 'photo' ||
                              item.dataUrl.startsWith('data:image/') ||
                              item.mimeType.startsWith('image/');
                            const kindIcon =
                              item.kind === 'photo'
                                ? '🖼️'
                                : item.kind === 'note'
                                ? '📝'
                                : item.kind === 'other'
                                ? '📦'
                                : '📄';
                            return (
                              <div
                                key={item.id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0f2334] border border-sky-200/15 p-3.5 rounded-xl hover:border-sky-300/40 transition"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  {isPhoto && item.dataUrl ? (
                                    <img
                                      src={item.dataUrl}
                                      alt={item.title}
                                      className="w-14 h-12 rounded-lg object-cover border border-white/15 shrink-0 bg-slate-900"
                                    />
                                  ) : (
                                    <div className="w-14 h-12 rounded-lg bg-[#06111c] border border-sky-300/25 flex items-center justify-center text-xl shrink-0">
                                      {kindIcon}
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    <strong className="text-xs sm:text-sm block truncate text-white">
                                      {item.title}
                                    </strong>
                                    <div className="text-[11px] text-slate-400 mt-0.5 flex flex-wrap items-center gap-1.5">
                                      <span className="text-sky-300 font-semibold">{item.category}</span>
                                      {item.fileName && <span>· {item.fileName}</span>}
                                      {item.sizeBytes > 0 && (
                                        <span>· {formatFileSize(item.sizeBytes)}</span>
                                      )}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setPreviewVaultItem(item)}
                                    className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/35 text-cyan-200 text-[11px] font-bold cursor-pointer"
                                  >
                                    👁 Lihat
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDownloadVaultItem(item)}
                                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/35 text-emerald-200 text-[11px] font-bold cursor-pointer"
                                  >
                                    ⬇ Unduh
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleEditVaultItem(item)}
                                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingDelete({ kind: 'vault', id: item.id })}
                                    className="px-3 py-1.5 rounded-lg bg-rose-900/70 hover:bg-rose-700 text-[11px] font-semibold cursor-pointer"
                                  >
                                    Hapus
                                  </button>
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <p className="text-xs text-slate-400 py-4 text-center bg-[#06111c]/60 rounded-xl border border-white/10">
                            Belum ada berkas yang cocok di Brankas Data.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'works' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold mb-1">
                          Kelola Karya &amp; Link Digital ({worksList.length}/{MAX_DIGITAL_WORKS})
                        </h2>
                        <p className="text-xs text-slate-400 max-w-2xl">
                          Tambah, edit, urutkan, atau hapus seluruh link karya Anda (Game PJOK, Manajemen Guru PJOK, Produk Lainnya, Generator Prompt AI, Ruang Murid, Karya Desain, dan Generator Modul Ajar SD–SMA) langsung dari sini. Perubahan langsung tampil di halaman publik dan tersimpan ke Firebase Cloud.
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {confirmResetWorks ? (
                          <>
                            <button
                              type="button"
                              onClick={handleResetDefaultWorks}
                              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-extrabold cursor-pointer"
                            >
                              Ya, Reset {DIGITAL_WORKS_CATALOG.length} Karya
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmResetWorks(false)}
                              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold cursor-pointer"
                            >
                              Batal
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmResetWorks(true)}
                            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-bold cursor-pointer"
                          >
                            ↺ Reset Default ({DIGITAL_WORKS_CATALOG.length} Karya)
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Form Tambah / Edit Karya Digital */}
                    <form
                      id="digitalWorksForm"
                      onSubmit={handleWorkSubmit}
                      className="p-4 rounded-2xl bg-[#06111c] border border-amber-400/25 space-y-3.5"
                    >
                      <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                        {workEditId ? '✎ Edit Karya Digital' : '＋ Tambah Karya / Link Baru'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="dw_title" className="block text-[11px] text-sky-200 mb-1">
                            Judul Karya *
                          </label>
                          <input
                            id="dw_title"
                            required
                            maxLength={160}
                            value={workTitle}
                            onChange={(e) => setWorkTitle(e.target.value)}
                            placeholder="Contoh: Portal PGRI Pulau Sembilan"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="dw_category" className="block text-[11px] text-sky-200 mb-1">
                            Kategori Halaman *
                          </label>
                          <select
                            id="dw_category"
                            value={workCategoryKey}
                            onChange={(e) =>
                              handleWorkCategoryChange(e.target.value as DigitalWorkCategory)
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          >
                            {DIGITAL_WORK_CATEGORIES.map((cat) => (
                              <option key={cat.key} value={cat.key}>
                                {cat.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_0.6fr] gap-3">
                        <div>
                          <label htmlFor="dw_url" className="block text-[11px] text-sky-200 mb-1">
                            URL Tautan (https://...) *
                          </label>
                          <input
                            id="dw_url"
                            required
                            maxLength={500}
                            value={workUrl}
                            onChange={(e) => setWorkUrl(e.target.value)}
                            placeholder="https://contoh-karya-anda.vercel.app/"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label htmlFor="dw_accent" className="block text-[11px] text-sky-200 mb-1">
                            Warna Aksen Kartu
                          </label>
                          <select
                            id="dw_accent"
                            value={workAccent}
                            onChange={(e) =>
                              setWorkAccent(e.target.value as DigitalWorkItem['accent'])
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          >
                            <option value="sky">Biru Langit (Sky)</option>
                            <option value="emerald">Hijau (Emerald)</option>
                            <option value="indigo">Biru Tua (Indigo)</option>
                            <option value="amber">Kuning Emas (Amber)</option>
                            <option value="rose">Merah Muda (Rose)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="dw_catLabel" className="block text-[11px] text-sky-200 mb-1">
                            Label Kategori Kecil
                          </label>
                          <input
                            id="dw_catLabel"
                            maxLength={80}
                            value={workCategoryLabel}
                            onChange={(e) => setWorkCategoryLabel(e.target.value)}
                            placeholder="Produk Lainnya"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="dw_badge" className="block text-[11px] text-sky-200 mb-1">
                            Badge Singkat
                          </label>
                          <input
                            id="dw_badge"
                            maxLength={60}
                            value={workBadge}
                            onChange={(e) => setWorkBadge(e.target.value)}
                            placeholder="PORTAL ORGANISASI"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white uppercase"
                          />
                        </div>
                        <div>
                          <label htmlFor="dw_cta" className="block text-[11px] text-sky-200 mb-1">
                            Teks Tombol CTA
                          </label>
                          <input
                            id="dw_cta"
                            maxLength={60}
                            value={workCtaLabel}
                            onChange={(e) => setWorkCtaLabel(e.target.value)}
                            placeholder="Kunjungi Portal ↗"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="dw_desc" className="block text-[11px] text-sky-200 mb-1">
                          Deskripsi Singkat
                        </label>
                        <textarea
                          id="dw_desc"
                          rows={2}
                          maxLength={600}
                          value={workDescription}
                          onChange={(e) => setWorkDescription(e.target.value)}
                          placeholder="Jelaskan secara singkat fungsi atau manfaat karya ini..."
                          className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white resize-y"
                        />
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                        {workEditId && (
                          <button
                            type="button"
                            onClick={resetWorkForm}
                            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
                          >
                            Batal Edit
                          </button>
                        )}
                        <button
                          type="submit"
                          id="saveWorkBtn"
                          className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          {workEditId ? 'Simpan Perubahan Karya' : '＋ Tambah Karya'}
                        </button>
                      </div>
                    </form>

                    {/* Filter Kategori Karya */}
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setWorkFilterCat('all')}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          workFilterCat === 'all'
                            ? 'bg-amber-400 text-slate-950 border-amber-400'
                            : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        Semua ({worksList.length})
                      </button>
                      {DIGITAL_WORK_CATEGORIES.map((cat) => {
                        const count = worksList.filter((w) => w.categoryKey === cat.key).length;
                        return (
                          <button
                            key={cat.key}
                            type="button"
                            onClick={() => setWorkFilterCat(cat.key)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                              workFilterCat === cat.key
                                ? 'bg-amber-400 text-slate-950 border-amber-400'
                                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {cat.label} ({count})
                          </button>
                        );
                      })}
                    </div>

                    {/* Daftar Karya Digital */}
                    <div id="digitalWorksList" className="space-y-2.5">
                      {worksList
                        .filter((w) => workFilterCat === 'all' || w.categoryKey === workFilterCat)
                        .map((work) => {
                          const realIdx = worksList.findIndex((x) => x.id === work.id);
                          const accentChip =
                            work.accent === 'emerald'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                              : work.accent === 'amber'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-400/30'
                                : work.accent === 'indigo'
                                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-400/30'
                                  : work.accent === 'rose'
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-400/30'
                                    : 'bg-sky-500/20 text-sky-300 border-sky-400/30';
                          const isConfirmingDel = confirmDeleteWorkId === work.id;

                          return (
                            <div
                              key={work.id}
                              data-work-id={work.id}
                              className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#0f2334] border border-sky-200/20"
                            >
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="w-6 h-6 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-[10px] font-extrabold text-sky-300 shrink-0">
                                    {realIdx + 1}
                                  </span>
                                  <strong className="text-xs sm:text-sm text-white truncate">
                                    {work.title}
                                  </strong>
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${accentChip}`}>
                                    {work.badge}
                                  </span>
                                </div>
                                <div className="text-[11px] text-slate-300 truncate font-mono">
                                  {work.url}
                                </div>
                                <div className="text-[11px] text-slate-400">
                                  {work.categoryLabel} · Tombol: <strong className="text-slate-200">{work.ctaLabel}</strong>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  disabled={realIdx === 0}
                                  onClick={() => handleMoveWork(work.id, 'up')}
                                  title="Geser Atas"
                                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-bold cursor-pointer"
                                >
                                  ↑
                                </button>
                                <button
                                  type="button"
                                  disabled={realIdx === worksList.length - 1}
                                  onClick={() => handleMoveWork(work.id, 'down')}
                                  title="Geser Bawah"
                                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-bold cursor-pointer"
                                >
                                  ↓
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleEditWork(work)}
                                  className="px-3 py-1.5 rounded-lg bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/30 text-[11px] font-bold text-sky-200 cursor-pointer"
                                >
                                  Edit
                                </button>
                                {isConfirmingDel ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteWork(work.id)}
                                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-extrabold cursor-pointer"
                                    >
                                      Yakin Hapus
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteWorkId('')}
                                      className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
                                    >
                                      Batal
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteWorkId(work.id)}
                                    className="px-3 py-1.5 rounded-lg bg-rose-900/70 hover:bg-rose-700 text-[11px] font-semibold cursor-pointer"
                                  >
                                    Hapus
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      {worksList.filter((w) => workFilterCat === 'all' || w.categoryKey === workFilterCat).length === 0 && (
                        <p className="text-xs text-slate-400 py-6 text-center bg-[#06111c]/60 rounded-xl border border-white/10">
                          Belum ada karya digital di kategori ini. Tambahkan melalui formulir di atas.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === 'menubar' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold mb-1">
                          Kelola Menu Bar &amp; Navigasi Atas
                        </h2>
                        <p className="text-xs text-slate-400 max-w-2xl">
                          Anda dapat mengganti nama menu, mengubah urutan, menambahkan menu baru dengan link eksternal (seperti Google Drive, Lynk.id, Canva, YouTube), serta mengatur agar terbuka di <strong>Tab Baru (New Tab ↗)</strong> saat diklik.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleResetDefaultMenu}
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-[11px] font-bold cursor-pointer"
                      >
                        ↺ Reset Menu Default
                      </button>
                    </div>

                    {/* Form Tambah / Edit Menu */}
                    <form
                      id="menuBarForm"
                      onSubmit={handleMenuSubmit}
                      className="p-4 rounded-2xl bg-[#06111c] border border-sky-400/25 space-y-3.5"
                    >
                      <div className="text-xs font-extrabold text-sky-300 uppercase tracking-wider">
                        {menuEditId ? '✎ Edit Item Menu Bar' : '＋ Tambah Item Menu Baru'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="mb_label" className="block text-[11px] text-sky-200 mb-1">
                            Nama / Label Menu
                          </label>
                          <input
                            id="mb_label"
                            required
                            maxLength={28}
                            value={menuLabel}
                            onChange={(e) => setMenuLabel(e.target.value)}
                            placeholder="Contoh: GRAFIS / TOKO / DRIVE"
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white uppercase"
                          />
                        </div>
                        <div>
                          <label htmlFor="mb_type" className="block text-[11px] text-sky-200 mb-1">
                            Jenis Tujuan Saat Diklik
                          </label>
                          <select
                            id="mb_type"
                            value={menuType}
                            onChange={(e) => setMenuType(e.target.value as 'page' | 'link')}
                            className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                          >
                            <option value="page">Halaman Internal Website</option>
                            <option value="link">Link URL Eksternal / Custom</option>
                          </select>
                        </div>
                        <div>
                          {menuType === 'page' ? (
                            <>
                              <label htmlFor="mb_page" className="block text-[11px] text-sky-200 mb-1">
                                Pilih Halaman Internal
                              </label>
                              <select
                                id="mb_page"
                                value={menuPage}
                                onChange={(e) =>
                                  setMenuPage(e.target.value as PageName | 'contact')
                                }
                                className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                              >
                                <option value="home">HOME (Beranda Bento)</option>
                                <option value="about">ABOUT (Profil Lengkap)</option>
                                <option value="writer">WRITER (Artikel &amp; Catatan)</option>
                                <option value="design">DESIGN (Galeri Portofolio)</option>
                                <option value="learning">BELAJAR (Pusat Belajar)</option>
                                <option value="products">KARYA (Produk Digital)</option>
                                <option value="contact">CONTACT (Bagian Kontak Bawah)</option>
                              </select>
                            </>
                          ) : (
                            <>
                              <label htmlFor="mb_url" className="block text-[11px] text-sky-200 mb-1">
                                Masukkan Link URL Tujuan
                              </label>
                              <input
                                id="mb_url"
                                value={menuUrl}
                                onChange={(e) => setMenuUrl(e.target.value)}
                                placeholder="https://lynk.id/arisensei"
                                className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                              />
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap items-center gap-4">
                          <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                            <input
                              id="mb_newTab"
                              type="checkbox"
                              checked={menuNewTab}
                              onChange={(e) => setMenuNewTab(e.target.checked)}
                              className="accent-sky-400 w-4 h-4"
                            />
                            <span>Buka di Tab Baru (New Tab ↗)</span>
                          </label>
                          <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                            <input
                              id="mb_enabled"
                              type="checkbox"
                              checked={menuEnabled}
                              onChange={(e) => setMenuEnabled(e.target.checked)}
                              className="accent-emerald-400 w-4 h-4"
                            />
                            <span>Tampilkan di Menu Bar</span>
                          </label>
                        </div>

                        <div className="flex items-center gap-2">
                          {menuEditId && (
                            <button
                              type="button"
                              onClick={resetMenuForm}
                              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
                            >
                              Batal Edit
                            </button>
                          )}
                          <button
                            type="submit"
                            id="saveMenuBtn"
                            className="px-5 py-2 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                          >
                            {menuEditId ? 'Simpan Perubahan Menu' : '＋ Tambah ke Menu Bar'}
                          </button>
                        </div>
                      </div>
                    </form>

                    {/* Daftar Item Menu Bar */}
                    <div id="menuBarList" className="space-y-2.5">
                      {menuItems.map((item, idx) => (
                        <div
                          key={item.id}
                          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl border ${
                            item.enabled !== false
                              ? 'bg-[#0f2334] border-sky-200/20'
                              : 'bg-[#08121c] border-white/10 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-[11px] font-extrabold text-sky-300">
                              {idx + 1}
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <strong className="text-xs sm:text-sm tracking-wider">
                                  {item.label}
                                </strong>
                                <span
                                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                    item.type === 'link'
                                      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                                      : 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                                  }`}
                                >
                                  {item.type === 'link' ? 'LINK URL' : 'HALAMAN INTERNAL'}
                                </span>
                                {item.openInNewTab && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
                                    NEW TAB ↗
                                  </span>
                                )}
                                {item.enabled === false && (
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold">
                                    DISEMBUNYIKAN
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                {item.type === 'link'
                                  ? `Tujuan: ${item.url}`
                                  : `Tujuan: ${pageLabels[item.page || 'home']}`}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => handleMoveMenu(item.id, 'up')}
                              title="Geser ke Kiri / Atas"
                              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-bold cursor-pointer"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              disabled={idx === menuItems.length - 1}
                              onClick={() => handleMoveMenu(item.id, 'down')}
                              title="Geser ke Kanan / Bawah"
                              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-bold cursor-pointer"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleMenuEnabled(item)}
                              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
                            >
                              {item.enabled !== false ? 'Sembunyikan' : 'Tampilkan'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditMenu(item)}
                              className="px-3 py-1.5 rounded-lg bg-sky-500/25 hover:bg-sky-500/40 border border-sky-400/30 text-[11px] font-bold text-sky-200 cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMenu(item.id)}
                              className="px-3 py-1.5 rounded-lg bg-rose-900/70 hover:bg-rose-700 text-[11px] font-semibold cursor-pointer"
                            >
                              Hapus
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'photos' && (
                  <div>
                    <h2 className="text-lg font-bold mb-1">
                      Kelola 6 Slot Foto Website (Khusus Admin)
                    </h2>
                    <p className="text-xs text-slate-400 mb-4">
                      Foto utama pada <strong>SLOT 1</strong> otomatis ditempatkan menyatu dari atas kartu hitam hingga tertutup di belakang kartu <strong>PENULIS / INTRODUCE MY SELF</strong> (persis konsep Gambar 2 di HP maupun Desktop).
                    </p>

                    <div className="space-y-4">
                      {/* SLOT 1: HERO UTAMA */}
                      <div className="p-4 rounded-2xl bg-[#06111c] border border-sky-400/25">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <label className="text-xs font-extrabold text-sky-300">
                            SLOT 1 · Foto Utama Tengah (Hero Menyatu di Belakang Kartu Penulis)
                          </label>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              id="cmsHeroLockBtn"
                              onClick={() => {
                                const nextLocked = !heroLocked;
                                setHeroLocked(nextLocked);
                                commitHeroTransformNow(
                                  heroScale,
                                  heroOffsetY,
                                  heroOffsetX,
                                  nextLocked,
                                  nextLocked
                                    ? 'Posisi SLOT 1 dikunci & tersimpan permanen!'
                                    : 'Kunci posisi SLOT 1 dibuka. Anda dapat mengatur ulang.'
                                );
                              }}
                              aria-pressed={heroLocked}
                              className={`text-[10px] px-3 py-1 rounded-full font-bold cursor-pointer transition border ${
                                heroLocked
                                  ? 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border-emerald-400/50'
                                  : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border-amber-400/40'
                              }`}
                            >
                              {heroLocked ? '🔒 Terkunci (Klik untuk Buka)' : '🔓 Simpan & Kunci Posisi'}
                            </button>
                            <button
                              type="button"
                              disabled={heroLocked}
                              onClick={() => {
                                if (heroLocked) return;
                                setHeroScale(100);
                                setHeroOffsetY(0);
                                setHeroOffsetX(0);
                                commitHeroTransformNow(
                                  100,
                                  0,
                                  0,
                                  false,
                                  'Posisi foto utama direset ke posisi ideal!'
                                );
                              }}
                              className={`text-[10px] px-2.5 py-1 rounded-full font-bold transition ${
                                heroLocked
                                  ? 'bg-white/5 text-slate-500 cursor-not-allowed'
                                  : 'bg-white/10 hover:bg-white/20 text-sky-200 cursor-pointer'
                              }`}
                            >
                              ↺ Reset Posisi Ideal
                            </button>
                            {(draftPhotos.hero || urlInputs.hero) && (
                              <button
                                type="button"
                                onClick={() => handleClearPhotoSlot('hero')}
                                className="text-[10px] px-2.5 py-1 rounded-full bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 font-bold cursor-pointer"
                              >
                                ✕ Hapus
                              </button>
                            )}
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-semibold">
                              Auto Hapus Background Putih
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                          <div>
                            <label
                              htmlFor="cmsFile-hero"
                              className="block text-[10px] text-slate-400 mb-1"
                            >
                              Unggah dari Perangkat
                            </label>
                            <input
                              id="cmsFile-hero"
                              type="file"
                              accept="image/*"
                              onChange={handleHeroFileChange}
                              className="block w-full text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-bold file:bg-sky-500 file:text-white cursor-pointer"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="cmsUrl-hero"
                              className="block text-[10px] text-slate-400 mb-1"
                            >
                              Atau URL / Path Foto
                            </label>
                            <input
                              id="cmsUrl-hero"
                              value={urlInputs.hero}
                              onChange={(e) =>
                                setUrlInputs((prev) => ({ ...prev, hero: e.target.value }))
                              }
                              placeholder="https://... atau assets/hero.png"
                              className="w-full px-3 py-2 rounded-xl bg-[#0b1b2b] border border-sky-200/20 text-xs text-white"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-sky-200/15">
                          <div>
                            <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer mb-1.5">
                              <input
                                id="cmsAutoRemoveBg"
                                type="checkbox"
                                checked={autoRemoveBg}
                                onChange={(e) => {
                                  const checked = e.target.checked;
                                  setAutoRemoveBg(checked);
                                  if (rawHeroImageRef.current) {
                                    processHeroImage(rawHeroImageRef.current, checked, bgThreshold);
                                  }
                                }}
                                className="accent-sky-500 w-4 h-4"
                              />
                              <span>Hapus Background Putih Otomatis</span>
                            </label>
                            <div className="flex justify-between text-[10px] text-slate-400">
                              <span>Sensitivitas Hapus Putih</span>
                              <span id="cmsThresholdVal">{bgThreshold}</span>
                            </div>
                            <input
                              id="cmsBgThreshold"
                              type="range"
                              min="185"
                              max="252"
                              value={bgThreshold}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                setBgThreshold(val);
                              }}
                              onPointerUp={() => {
                                if (rawHeroImageRef.current) {
                                  processHeroImage(rawHeroImageRef.current, autoRemoveBg, bgThreshold);
                                }
                              }}
                              onKeyUp={() => {
                                if (rawHeroImageRef.current) {
                                  processHeroImage(rawHeroImageRef.current, autoRemoveBg, bgThreshold);
                                }
                              }}
                              aria-label="Sensitivitas Hapus Putih"
                              className="w-full accent-sky-500"
                            />
                          </div>
                          <div className="space-y-1.5">
                            {heroLocked && (
                              <div className="px-2.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-400/35 text-[10px] text-emerald-300 font-semibold">
                                🔒 Posisi tersimpan &amp; dikunci agar tidak berubah saat reload. Klik{' '}
                                <strong>Terkunci</strong> di atas jika ingin mengubah lagi.
                              </div>
                            )}
                            <div className="flex justify-between text-[10px] text-slate-400">
                              <span>
                                Skala / Ukuran Foto ({HERO_TRANSFORM_BOUNDS.MIN_SCALE}% – {HERO_TRANSFORM_BOUNDS.MAX_SCALE}%)
                              </span>
                              <span id="cmsHeroScaleVal" className="font-bold text-sky-300">
                                {heroScale}%
                              </span>
                            </div>
                            <input
                              id="cmsHeroScale"
                              type="range"
                              disabled={heroLocked}
                              min={HERO_TRANSFORM_BOUNDS.MIN_SCALE}
                              max={HERO_TRANSFORM_BOUNDS.MAX_SCALE}
                              value={heroScale}
                              onChange={(e) => {
                                if (heroLocked) return;
                                const val = Number(e.target.value);
                                setHeroScale(val);
                                scheduleHeroTransformSave(val, heroOffsetY, heroOffsetX, false);
                              }}
                              onPointerUp={flushHeroTransformSave}
                              onTouchEnd={flushHeroTransformSave}
                              onKeyUp={flushHeroTransformSave}
                              aria-label="Skala / Ukuran Foto"
                              className={`w-full accent-sky-500 ${heroLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                            <div className="flex justify-between text-[10px] text-slate-400">
                              <span>
                                Geser Atas / Bawah ({HERO_TRANSFORM_BOUNDS.MIN_OFFSET_Y}px – +{HERO_TRANSFORM_BOUNDS.MAX_OFFSET_Y}px)
                              </span>
                              <span id="cmsHeroOffsetVal" className="font-bold text-sky-300">
                                {heroOffsetY > 0 ? `+${heroOffsetY}` : heroOffsetY}px
                              </span>
                            </div>
                            <input
                              id="cmsHeroOffsetY"
                              type="range"
                              disabled={heroLocked}
                              min={HERO_TRANSFORM_BOUNDS.MIN_OFFSET_Y}
                              max={HERO_TRANSFORM_BOUNDS.MAX_OFFSET_Y}
                              value={heroOffsetY}
                              onChange={(e) => {
                                if (heroLocked) return;
                                const val = Number(e.target.value);
                                setHeroOffsetY(val);
                                scheduleHeroTransformSave(heroScale, val, heroOffsetX, false);
                              }}
                              onPointerUp={flushHeroTransformSave}
                              onTouchEnd={flushHeroTransformSave}
                              onKeyUp={flushHeroTransformSave}
                              aria-label="Geser Atas / Bawah"
                              className={`w-full accent-sky-500 ${heroLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                            <div className="flex justify-between text-[10px] text-slate-400">
                              <span>
                                Geser Kiri / Kanan ({HERO_TRANSFORM_BOUNDS.MIN_OFFSET_X}px – +{HERO_TRANSFORM_BOUNDS.MAX_OFFSET_X}px)
                              </span>
                              <span id="cmsHeroOffsetXVal" className="font-bold text-sky-300">
                                {heroOffsetX > 0 ? `+${heroOffsetX}` : heroOffsetX}px
                              </span>
                            </div>
                            <input
                              id="cmsHeroOffsetX"
                              type="range"
                              disabled={heroLocked}
                              min={HERO_TRANSFORM_BOUNDS.MIN_OFFSET_X}
                              max={HERO_TRANSFORM_BOUNDS.MAX_OFFSET_X}
                              value={heroOffsetX}
                              onChange={(e) => {
                                if (heroLocked) return;
                                const val = Number(e.target.value);
                                setHeroOffsetX(val);
                                scheduleHeroTransformSave(heroScale, heroOffsetY, val, false);
                              }}
                              onPointerUp={flushHeroTransformSave}
                              onTouchEnd={flushHeroTransformSave}
                              onKeyUp={flushHeroTransformSave}
                              aria-label="Geser Kiri / Kanan"
                              className={`w-full accent-sky-500 ${heroLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                            />
                          </div>
                        </div>
                      </div>

                      {/* SLOT 2 - 6 */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {(
                          [
                            { key: 'avatar', title: 'SLOT 2 · Foto Profil Bulat (Kiri Atas)' },
                            { key: 'writerCard', title: 'SLOT 3 · Foto Kartu PENULIS' },
                            { key: 'gallery1', title: 'SLOT 4 · Foto Galeri Kanan Atas' },
                            { key: 'gallery2', title: 'SLOT 5 · Foto Galeri Kanan Bawah' },
                            { key: 'aboutPhoto', title: 'SLOT 6 · Foto Profil Halaman ABOUT' },
                          ] as const
                        ).map((slot) => (
                          <div
                            key={slot.key}
                            className={`p-3.5 rounded-2xl bg-[#06111c] border border-sky-200/15 space-y-2 ${
                              slot.key === 'aboutPhoto' ? 'sm:col-span-2' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <label
                                htmlFor={`cmsFile-${slot.key}`}
                                className="block text-xs font-bold text-sky-300"
                              >
                                {slot.title}
                              </label>
                              {(draftPhotos[slot.key] || urlInputs[slot.key]) && (
                                <button
                                  type="button"
                                  onClick={() => handleClearPhotoSlot(slot.key)}
                                  className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 font-bold cursor-pointer"
                                >
                                  ✕ Hapus
                                </button>
                              )}
                            </div>
                            <input
                              id={`cmsFile-${slot.key}`}
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleOtherFileChange(slot.key, e)}
                              className="block w-full text-[11px] file:mr-2 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-slate-600 file:text-white cursor-pointer"
                            />
                            <input
                              id={`cmsUrl-${slot.key}`}
                              value={urlInputs[slot.key]}
                              onChange={(e) =>
                                setUrlInputs((prev) => ({ ...prev, [slot.key]: e.target.value }))
                              }
                              aria-label={`URL ${slot.title}`}
                              placeholder="Atau tempel URL foto (https://...)"
                              className="w-full px-3 py-1.5 rounded-lg bg-[#0b1b2b] border border-sky-200/15 text-[11px] text-white"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <p className="text-[11px] text-slate-400">
                          Tip: Untuk situs online dengan banyak foto resolusi tinggi, gunakan URL gambar atau simpan ke folder <code>assets/</code>.
                        </p>
                        <button
                          type="button"
                          id="saveAllPhotosBtn"
                          onClick={handleSaveAllPhotos}
                          className="px-5 py-2.5 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          Simpan Semua Foto
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'profile' && (
                  <div>
                    <h2 className="text-lg font-bold mb-1">
                      Edit Profil, Halaman Home &amp; About
                    </h2>
                    <p className="text-xs text-slate-400 mb-4">
                      Perubahan di sini langsung memperbarui halaman Home dan About Anda. Untuk mengganti foto, gunakan menu <strong>📷 Kelola 6 Foto</strong>.
                    </p>
                    <form id="profileForm" onSubmit={handleProfileSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="pf_fullName" className="block text-[11px] text-sky-200 mb-1">
                            Nama Lengkap / Judul Utama
                          </label>
                          <input
                            id="pf_fullName"
                            required
                            value={profileForm.fullName}
                            onChange={(e) =>
                              setProfileForm((p) => ({ ...p, fullName: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="pf_degreeName"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            Nama dengan Gelar (About)
                          </label>
                          <input
                            id="pf_degreeName"
                            value={profileForm.degreeName}
                            onChange={(e) =>
                              setProfileForm((p) => ({ ...p, degreeName: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="pf_brandAlias"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            Nama Panggilan / Brand
                          </label>
                          <input
                            id="pf_brandAlias"
                            value={profileForm.brandAlias}
                            onChange={(e) =>
                              setProfileForm((p) => ({ ...p, brandAlias: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="pf_handle" className="block text-[11px] text-sky-200 mb-1">
                            Username / Handle
                          </label>
                          <input
                            id="pf_handle"
                            value={profileForm.handle}
                            onChange={(e) =>
                              setProfileForm((p) => ({ ...p, handle: e.target.value }))
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="pf_subtitle" className="block text-[11px] text-sky-200 mb-1">
                          Subtitle Home
                        </label>
                        <input
                          id="pf_subtitle"
                          value={profileForm.subtitle}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, subtitle: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="pf_roleLine" className="block text-[11px] text-sky-200 mb-1">
                          Baris Profesi (Halaman About)
                        </label>
                        <input
                          id="pf_roleLine"
                          value={profileForm.roleLine}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, roleLine: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="pf_bioShort" className="block text-[11px] text-sky-200 mb-1">
                          Bio Singkat (Atas Home)
                        </label>
                        <textarea
                          id="pf_bioShort"
                          rows={2}
                          value={profileForm.bioShort}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, bioShort: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="pf_introBio" className="block text-[11px] text-sky-200 mb-1">
                          Teks Introduce Myself (Bawah Home)
                        </label>
                        <textarea
                          id="pf_introBio"
                          rows={2}
                          value={profileForm.introBio}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, introBio: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="pf_aboutBio" className="block text-[11px] text-sky-200 mb-1">
                          Bio Lengkap (Halaman About)
                        </label>
                        <textarea
                          id="pf_aboutBio"
                          rows={3}
                          value={profileForm.aboutBio}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, aboutBio: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label htmlFor="pf_tagline" className="block text-[11px] text-sky-200 mb-1">
                          Tagline Bawah Home
                        </label>
                        <input
                          id="pf_tagline"
                          value={profileForm.tagline}
                          onChange={(e) =>
                            setProfileForm((p) => ({ ...p, tagline: e.target.value }))
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                      >
                        Simpan Perubahan Profil
                      </button>
                    </form>
                  </div>
                )}

                {activeTab === 'socials' && (
                  <div>
                    <h2 className="text-lg font-bold mb-1">Kelola Media Sosial &amp; Tautan</h2>
                    <p className="text-xs text-slate-400 mb-4">
                      Semua link yang diisi di sini otomatis aktif di halaman Home, About, dan bagian Contact. Kosongkan jika ingin disembunyikan.
                    </p>
                    <form id="socialsForm" onSubmit={handleSocialsSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="sc_instagram"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            Instagram URL
                          </label>
                          <input
                            id="sc_instagram"
                            value={socialsForm.instagram}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, instagram: e.target.value }))
                            }
                            placeholder="https://instagram.com/username"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="sc_facebook"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            Facebook URL
                          </label>
                          <input
                            id="sc_facebook"
                            value={socialsForm.facebook}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, facebook: e.target.value }))
                            }
                            placeholder="https://facebook.com/username"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="sc_youtube"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            YouTube URL
                          </label>
                          <input
                            id="sc_youtube"
                            value={socialsForm.youtube}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, youtube: e.target.value }))
                            }
                            placeholder="https://youtube.com/@channel"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="sc_tiktok" className="block text-[11px] text-sky-200 mb-1">
                            TikTok URL
                          </label>
                          <input
                            id="sc_tiktok"
                            value={socialsForm.tiktok}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, tiktok: e.target.value }))
                            }
                            placeholder="https://tiktok.com/@username"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="sc_lynkid" className="block text-[11px] text-sky-200 mb-1">
                            Lynk.id / Katalog Produk URL
                          </label>
                          <input
                            id="sc_lynkid"
                            value={socialsForm.lynkid}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, lynkid: e.target.value }))
                            }
                            placeholder="https://lynk.id/arisensei"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="sc_whatsapp"
                            className="block text-[11px] text-sky-200 mb-1"
                          >
                            WhatsApp Link (wa.me)
                          </label>
                          <input
                            id="sc_whatsapp"
                            value={socialsForm.whatsapp}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, whatsapp: e.target.value }))
                            }
                            placeholder="https://wa.me/628..."
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="sc_email" className="block text-[11px] text-sky-200 mb-1">
                            Email (awali dengan mailto:)
                          </label>
                          <input
                            id="sc_email"
                            value={socialsForm.email}
                            onChange={(e) =>
                              setSocialsForm((s) => ({ ...s, email: e.target.value }))
                            }
                            placeholder="mailto:email@gmail.com"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                      >
                        Simpan Semua Tautan
                      </button>
                    </form>
                  </div>
                )}

                {(activeTab === 'articles' || activeTab === 'portfolio') && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h2 className="text-lg font-bold font-grotesk">
                          Kelola {activeTab === 'articles' ? 'Artikel & Literasi SEO' : 'Portofolio & Karya Visual'}
                        </h2>
                        <p className="text-xs text-slate-400">
                          Mendukung upload gambar langsung dari perangkat (otomatis dikompresi) atau menggunakan Link URL gambar eksternal dengan preview anti-error.
                        </p>
                      </div>
                      {editId && (
                        <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200 text-[11px] font-bold">
                          Mode Edit Aktif
                        </span>
                      )}
                    </div>

                    {/* GENERATOR AI KHUSUS TAB ARTIKEL (REKOMENDASI TOPIK HIGH-CPC ADSENSE & ARTIKEL SEO LENGKAP) */}
                    {activeTab === 'articles' && (
                      <div className="mb-6 rounded-2xl bg-gradient-to-br from-emerald-950/60 via-[#0d2235] to-sky-950/60 border border-emerald-400/35 p-4 sm:p-5 shadow-xl">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                          <div>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-300 text-[10px] font-extrabold tracking-wider uppercase mb-1">
                              ✨ AI SEO &amp; HIGH-CPC ADSENSE GENERATOR
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-white font-grotesk">
                              Generator Rekomendasi Topik &amp; Artikel Otomatis Pendatang Trafik &amp; Cuan AdSense
                            </h3>
                            <p className="text-[11px] text-slate-300 mt-0.5">
                              Buat artikel mendalam (650–900+ kata) berstruktur SEO, subjudul H2/H3, dan FAQ yang disukai pengiklan Google Ads (CPC tinggi) hanya dengan 1 klik.
                            </p>
                          </div>
                        </div>

                        {/* Langkah 1: Cari Rekomendasi Topik Cuan */}
                        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5 mb-3">
                          <div>
                            <label htmlFor="aiNicheInput" className="block text-[10.5px] font-bold text-emerald-200 mb-1">
                              Bidang / Niche Riset Trafik &amp; Google Ads
                            </label>
                            <input
                              id="aiNicheInput"
                              value={aiNiche}
                              onChange={(e) => setAiNiche(e.target.value)}
                              placeholder="Contoh: Pendidikan, EdTech, AI untuk Guru, Modul Kurikulum Merdeka..."
                              className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-emerald-400/30 text-xs text-white"
                            />
                          </div>
                          <div className="flex items-end">
                            <button
                              type="button"
                              onClick={handleRecommendAiTopics}
                              disabled={aiLoadingTopics}
                              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-slate-950 text-xs font-extrabold cursor-pointer transition whitespace-nowrap"
                            >
                              {aiLoadingTopics ? '⏳ Meriset Topik Cuan...' : '🔍 Rekomendasi 5 Ide Topik Cuan'}
                            </button>
                          </div>
                        </div>

                        {/* Daftar 5 Ide Topik Rekomendasi AI */}
                        {aiSuggestions.length > 0 && (
                          <div className="mb-4 space-y-2">
                            <div className="text-[11px] font-bold text-emerald-200">
                              Pilih Ide Topik High-CPC di bawah untuk langsung dibuatkan artikel SEO penuh:
                            </div>
                            <div className="grid grid-cols-1 gap-2">
                              {aiSuggestions.map((sug, idx) => (
                                <div
                                  key={`${sug.title}-${idx}`}
                                  className="rounded-xl bg-[#071521]/90 border border-emerald-400/25 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:border-emerald-400/50 transition"
                                >
                                  <div className="space-y-1">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
                                        {sug.category}
                                      </span>
                                        <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                                          CPC: {sug.estimatedCpcTier}
                                        </span>
                                        <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                                          Keyword: {sug.targetKeyword}
                                        </span>
                                      </div>
                                      <div className="text-xs font-extrabold text-white">{sug.title}</div>
                                      <div className="text-[11px] text-slate-400">{sug.trafficPotential}</div>
                                    </div>
                                    <button
                                      type="button"
                                      disabled={aiLoadingArticle}
                                      onClick={() => {
                                        setAiTopicInput(sug.title);
                                        setAiKeywordInput(sug.targetKeyword);
                                        handleGenerateAiArticle(sug);
                                      }}
                                      className="px-3.5 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 disabled:opacity-50 text-slate-950 text-[11px] font-extrabold cursor-pointer shrink-0"
                                    >
                                      {aiLoadingArticle ? '⏳ Menulis...' : '⚡ Buat Artikel Ini'}
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Langkah 2: Generator Artikel Kustom */}
                          <div className="pt-3 border-t border-emerald-400/20 grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2.5 items-end">
                            <div>
                              <label htmlFor="aiCustomTopicInput" className="block text-[10.5px] font-bold text-sky-200 mb-1">
                                Atau Ketik Judul / Topik Artikel Sendiri
                              </label>
                              <input
                                id="aiCustomTopicInput"
                                value={aiTopicInput}
                                onChange={(e) => setAiTopicInput(e.target.value)}
                                placeholder="Contoh: Panduan Lengkap Deep Learning PJOK & Asesmen Digital"
                                className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/25 text-xs text-white"
                              />
                            </div>
                            <div>
                              <label htmlFor="aiCustomKeywordsInput" className="block text-[10.5px] font-bold text-sky-200 mb-1">
                                Target Kata Kunci SEO (Opsional)
                              </label>
                              <input
                                id="aiCustomKeywordsInput"
                                value={aiKeywordInput}
                                onChange={(e) => setAiKeywordInput(e.target.value)}
                                placeholder="Contoh: modul ajar pjok, edtech guru, kurikulum merdeka"
                                className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/25 text-xs text-white"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => handleGenerateAiArticle()}
                              disabled={aiLoadingArticle}
                              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 hover:from-sky-300 hover:to-emerald-300 disabled:opacity-50 text-slate-950 text-xs font-extrabold cursor-pointer transition whitespace-nowrap"
                            >
                              {aiLoadingArticle ? '⏳ AI Sedang Menulis...' : '✨ Buat Artikel SEO Lengkap'}
                            </button>
                          </div>

                        {aiLastResultMeta && (
                          <div className="mt-3 rounded-xl bg-emerald-950/70 border border-emerald-400/40 p-3 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="font-extrabold text-emerald-300">
                                ✅ Skor SEO Artikel: {aiLastResultMeta.seoScore}/100 (Siap Monetisasi Google AdSense)
                              </span>
                              <span className="text-[11px] text-sky-200">
                                Kata Kunci LSI: {aiLastResultMeta.seoKeywords.join(', ')}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-300">
                              💡 <strong>Tips Cuan AdSense:</strong> {aiLastResultMeta.monetizationTip}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'articles' && (
                      <div className="mb-6 rounded-2xl border border-sky-400/30 bg-[#071522]/90 p-4 sm:p-5 space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-300 text-[10px] font-extrabold tracking-wider uppercase mb-1">
                              📚 BANK {ARTICLE_DRAFT_BANK.length} DRAF ARTIKEL SIAP PILIH
                            </span>
                            <h3 className="text-sm sm:text-base font-extrabold text-white font-grotesk">
                              Pilih Draf Edukasi, Tambahkan Pengalaman Kelas Anda, Lalu Tayangkan
                            </h3>
                            <p className="text-[11px] text-slate-300 mt-0.5">
                              Klik draf untuk mengisi form editor otomatis (status awal <strong>Draf</strong>). Ganti bagian <code>[Catatan Praktik Guru: ...]</code> dengan 1–2 kalimat pengalaman asli Anda sebelum mempublikasikan.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const xml = buildSitemapXml(articles);
                              const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = 'sitemap.xml';
                              document.body.appendChild(a);
                              a.click();
                              a.remove();
                              URL.revokeObjectURL(url);
                              const publishedCount = articles.filter((art) => art.published).length;
                              onToast(
                                `sitemap.xml diunduh (${publishedCount} artikel tayang). Ganti file public/sitemap.xml lalu push ke GitHub.`
                              );
                            }}
                            className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-400 hover:text-slate-950 border border-emerald-400/35 text-emerald-200 text-[11px] font-extrabold cursor-pointer transition shrink-0"
                            title="Ekspor daftar seluruh halaman dan artikel tayang ke file sitemap.xml untuk Google Search Console"
                          >
                            🗺️ Unduh sitemap.xml
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {(
                            [
                              'Semua',
                              'Pickleball',
                              'Materi Olahraga',
                              'Pendidikan PJOK',
                              'Kurikulum Merdeka',
                              'EduTech & AI',
                              'Desain Edukasi',
                            ] as const
                          ).map((cat) => {
                            const count =
                              cat === 'Semua'
                                ? ARTICLE_DRAFT_BANK.length
                                : ARTICLE_DRAFT_BANK.filter((d) => d.category === cat).length;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => setDraftBankFilter(cat)}
                                className={
                                  draftBankFilter === cat
                                    ? 'px-3 py-1 rounded-full bg-sky-400 text-slate-950 text-[11px] font-extrabold cursor-pointer'
                                    : 'px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-[11px] font-bold cursor-pointer'
                                }
                              >
                                {cat} ({count})
                              </button>
                            );
                          })}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                          {ARTICLE_DRAFT_BANK.filter(
                            (d) => draftBankFilter === 'Semua' || d.category === draftBankFilter
                          ).map((draft) => {
                            const alreadyExists = articles.some(
                              (a) => a.title.trim().toLowerCase() === draft.title.trim().toLowerCase()
                            );
                            const draftWords = draft.body.trim().split(/\s+/).length;
                            return (
                              <div
                                key={draft.id}
                                className="rounded-xl bg-[#06111c] border border-white/10 hover:border-sky-400/40 p-3 flex flex-col justify-between gap-2 transition"
                              >
                                <div>
                                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1">
                                    <div className="flex items-center gap-1.5">
                                      <span className="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 text-[10px] font-extrabold">
                                        {draft.category}
                                      </span>
                                      <span
                                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                          draftWords >= 700
                                            ? 'bg-emerald-500/15 text-emerald-300'
                                            : 'bg-white/5 text-slate-300'
                                        }`}
                                      >
                                        ~{draftWords} kata
                                      </span>
                                    </div>
                                    {alreadyExists && (
                                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                                        ✓ Sudah ada
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs font-extrabold text-white leading-snug mb-1">
                                    {draft.title}
                                  </div>
                                  <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
                                    {draft.summary}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    resetContentForm();
                                    setContentTitle(draft.title);
                                    setContentCategory(draft.category);
                                    setContentSummary(draft.summary);
                                    setContentImageUrl(buildDraftThumbnail(draft));
                                    setContentBody(draft.body);
                                    setContentPublished('false');
                                    onToast(
                                      `Draf "${draft.thumbShortTitle}" dimuat! Lengkapi Catatan Praktik Guru lalu simpan.`
                                    );
                                    document
                                      .getElementById('contentTitle')
                                      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                  }}
                                  className="w-full py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-400 hover:text-slate-950 border border-sky-400/35 text-sky-200 text-[11px] font-extrabold cursor-pointer transition"
                                >
                                  📝 Gunakan Draf Ini
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* FORM ARTIKEL / PORTOFOLIO DENGAN DUAL UPLOAD GAMBAR & URL LINK */}
                    <form
                      id="contentForm"
                      onSubmit={(e) => handleContentSubmit(currentKind, e)}
                      className="space-y-3.5 mb-6 bg-[#0f2334]/75 border border-sky-200/20 p-4 rounded-2xl"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="title" className="block text-[11px] font-bold text-sky-200 mb-1">
                            Judul {activeTab === 'articles' ? 'Artikel' : 'Karya Portofolio'}
                          </label>
                          <input
                            id="title"
                            required
                            maxLength={140}
                            value={contentTitle}
                            onChange={(e) => setContentTitle(e.target.value)}
                            placeholder={
                              activeTab === 'articles'
                                ? 'Masukkan judul artikel SEO...'
                                : 'Masukkan judul karya / desain...'
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label htmlFor="category" className="block text-[11px] font-bold text-sky-200 mb-1">
                            Kategori
                          </label>
                          <input
                            id="category"
                            maxLength={60}
                            value={contentCategory}
                            onChange={(e) => setContentCategory(e.target.value)}
                            placeholder={
                              activeTab === 'articles'
                                ? 'Contoh: EdTech & AI, Kurikulum Merdeka, Olahraga'
                                : 'Contoh: Desain Sistem, Aplikasi Web, Modul Digital'
                            }
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                          />
                        </div>
                      </div>

                      {/* PANEL GAMBAR THUMBNAIL: BISA UPLOAD LANGSUNG ATAU TEMPEL LINK URL + PREVIEW ANTI-ERROR */}
                      <div className="rounded-xl bg-[#081523] border border-sky-300/25 p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <div>
                            <span className="text-xs font-extrabold text-sky-200">
                              🖼️ Gambar Thumbnail {activeTab === 'articles' ? 'Artikel' : 'Portofolio'} (Upload Langsung / Link URL)
                            </span>
                            <p className="text-[11px] text-slate-400">
                              Pilih file foto dari HP/Laptop Anda atau tempel link gambar. Dilengkapi proteksi thumbnail anti-pecah.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const svgCover = buildSvgThumb(
                                contentCategory || (activeTab === 'articles' ? 'ARTIKEL' : 'PORTOFOLIO'),
                                contentTitle || 'ARI SENSEI DIGITAL',
                                'Pak Ari Sensei · Digital Ecosystem',
                                activeTab === 'articles' ? '#0284c7' : '#6366f1',
                                activeTab === 'articles' ? '#38bdf8' : '#a855f7'
                              );
                              setContentImageUrl(svgCover);
                              onToast('Cover visual SVG otomatis berhasil dibuat!');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/35 text-sky-200 text-[11px] font-bold cursor-pointer"
                          >
                            🎨 Buat Cover Visual Otomatis
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px] gap-3 items-center">
                          <div className="space-y-2.5">
                            <div>
                              <label
                                htmlFor="contentImageUpload"
                                className="block text-[11px] font-semibold text-emerald-300 mb-1"
                              >
                                1. Upload Gambar Langsung dari Perangkat (JPG/PNG/WebP)
                              </label>
                              <input
                                id="contentImageUpload"
                                type="file"
                                accept="image/*"
                                onChange={handleContentImageFileChange}
                                className="block w-full text-[11px] text-slate-300 file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-emerald-400 file:text-slate-950 hover:file:bg-emerald-300 file:cursor-pointer"
                              />
                            </div>
                            <div>
                              <label htmlFor="imageUrl" className="block text-[11px] font-semibold text-sky-200 mb-1">
                                2. Atau Masukkan Link URL Gambar (https://... atau Data URI)
                              </label>
                              <div className="flex gap-2">
                                <input
                                  id="imageUrl"
                                  type="text"
                                  placeholder="https://images.unsplash.com/... atau upload di atas"
                                  value={contentImageUrl}
                                  onChange={(e) => setContentImageUrl(e.target.value)}
                                  className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                                />
                                {contentImageUrl && (
                                  <button
                                    type="button"
                                    onClick={() => setContentImageUrl('')}
                                    className="px-3 py-2 rounded-xl bg-rose-900/50 hover:bg-rose-800 text-rose-200 text-[11px] font-bold cursor-pointer shrink-0"
                                  >
                                    Reset
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Live Thumbnail Preview (Zero-Error Guaranteed) */}
                          <div className="rounded-xl overflow-hidden border border-sky-300/30 bg-slate-950 aspect-[16/10] relative">
                            <img
                              src={resolveSafeImageUrl(
                                contentImageUrl,
                                contentTitle || (activeTab === 'articles' ? 'Preview Artikel' : 'Preview Portofolio'),
                                contentCategory || (activeTab === 'articles' ? 'ARTIKEL' : 'PORTOFOLIO'),
                                activeTab === 'articles' ? 'articles' : 'portfolio'
                              )}
                              alt="Preview Thumbnail"
                              onError={(e) => {
                                const target = e.currentTarget;
                                const fallback = buildSvgThumb(
                                  contentCategory || 'ARI SENSEI',
                                  contentTitle || 'Preview Konten',
                                  'Pak Ari Sensei · Digital Ecosystem',
                                  '#0284c7',
                                  '#38bdf8'
                                );
                                if (target.src !== fallback) {
                                  target.src = fallback;
                                }
                              }}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-slate-950/80 text-[9px] font-bold text-sky-300 border border-sky-400/30">
                              Preview Thumbnail
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="summary" className="block text-[11px] font-bold text-sky-200 mb-1">
                          Ringkasan Singkat (Meta Description SEO)
                        </label>
                        <textarea
                          id="summary"
                          maxLength={500}
                          rows={2}
                          value={contentSummary}
                          onChange={(e) => setContentSummary(e.target.value)}
                          placeholder="Ringkasan 1-2 kalimat yang memikat pembaca & mesin pencari Google..."
                          className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label htmlFor="body" className="block text-[11px] font-bold text-sky-200">
                            Isi Lengkap {activeTab === 'articles' ? 'Artikel (Editor Visual seperti Blogger / WordPress)' : 'Deskripsi Portofolio'}
                          </label>
                          {(() => {
                            const words = countWords(contentBody);
                            if (activeTab !== 'articles') {
                              return (
                                <span className="text-[10.5px] text-emerald-300 font-semibold">
                                  {words} kata
                                </span>
                              );
                            }
                            const cls =
                              words >= 700
                                ? 'text-emerald-300'
                                : words >= 400
                                  ? 'text-sky-300'
                                  : 'text-amber-300';
                            const label =
                              words >= 700
                                ? 'Panjang ideal AdSense'
                                : words >= 400
                                  ? 'Bagus (target ≥ 700 kata)'
                                  : 'Perlu diperkaya';
                            return (
                              <span className={`text-[10.5px] font-semibold ${cls}`}>
                                {words} kata · {label}
                              </span>
                            );
                          })()}
                        </div>
                        {activeTab === 'articles' ? (
                          <RichArticleEditor
                            id="body"
                            value={contentBody}
                            onChange={setContentBody}
                            placeholder="Tulis isi lengkap artikel atau gunakan Generator AI / Bank Draf di atas..."
                          />
                        ) : (
                          <textarea
                            id="body"
                            rows={8}
                            value={contentBody}
                            onChange={(e) => setContentBody(e.target.value)}
                            placeholder="Tulis deskripsi lengkap portofolio..."
                            className="w-full px-3 py-2.5 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white leading-relaxed"
                          />
                        )}
                        {activeTab === 'articles' &&
                          stripHtmlToText(contentBody).includes('[Catatan Praktik Guru:') && (
                            <p className="mt-1.5 text-[11px] text-amber-300 leading-relaxed">
                              💡 Pengingat: bagian <code>[Catatan Praktik Guru: ...]</code> masih belum diganti. Tambahkan 1–2 kalimat pengalaman asli Anda di kelas agar artikel makin autentik sebelum ditayangkan.
                            </p>
                          )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <select
                          id="published"
                          aria-label="Status Publikasi"
                          value={contentPublished}
                          onChange={(e) => setContentPublished(e.target.value)}
                          className="px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white"
                        >
                          <option value="true">Publikasikan (Tampil di Web &amp; Cloud)</option>
                          <option value="false">Simpan sebagai Draft</option>
                        </select>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-sky-300 hover:bg-sky-200 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          {editId ? '💾 Perbarui Konten' : '🚀 Simpan & Publikasikan'}
                        </button>
                        <button
                          type="button"
                          onClick={resetContentForm}
                          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
                        >
                          Kosongkan Form
                        </button>
                      </div>
                    </form>

                    {/* DAFTAR ARTIKEL / PORTOFOLIO DENGAN PREVIEW THUMBNAIL ANTI-ERROR */}
                    <div id="contentList" className="space-y-2.5">
                      {currentList.length > 0 ? (
                        currentList.map((x) => {
                          const wordCount = (x.body || x.summary || '')
                            .trim()
                            .split(/\s+/)
                            .filter(Boolean).length;
                          const safeThumb = resolveSafeImageUrl(
                            x.imageUrl,
                            x.title,
                            x.category,
                            activeTab === 'articles' ? 'articles' : 'portfolio'
                          );
                          return (
                            <div
                              key={x.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0f2334] border border-sky-200/15 p-3 rounded-xl hover:border-sky-300/35 transition"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <img
                                  src={safeThumb}
                                  alt={x.title}
                                  onError={(e) => {
                                    const target = e.currentTarget;
                                    const fallback = buildSvgThumb(
                                      x.category || 'KONTEN',
                                      x.title,
                                      'Pak Ari Sensei · Digital Ecosystem',
                                      '#0284c7',
                                      '#38bdf8'
                                    );
                                    if (target.src !== fallback) {
                                      target.src = fallback;
                                    }
                                  }}
                                  className="w-16 h-12 rounded-lg object-cover border border-white/15 shrink-0 bg-slate-900"
                                />
                                <div className="min-w-0">
                                  <strong className="text-xs sm:text-sm block truncate text-white">
                                    {x.title}
                                  </strong>
                                  <small className="block text-[11px] text-slate-400 mt-0.5">
                                    {x.category || 'Tanpa kategori'} ·{' '}
                                    <span className={x.published ? 'text-emerald-300 font-semibold' : 'text-amber-300'}>
                                      {x.published ? 'Publikasi' : 'Draft'}
                                    </span>{' '}
                                    · {wordCount} kata
                                  </small>
                                </div>
                              </div>
                              <div className="flex gap-2 shrink-0">
                                <button
                                  type="button"
                                  aria-label={`Edit ${x.title}`}
                                  onClick={() => handleEditContentItem(x)}
                                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
                                >
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Hapus ${x.title}`}
                                  onClick={() => setPendingDelete({ kind: currentKind, id: x.id })}
                                  className="px-3 py-1.5 rounded-lg bg-rose-900/70 hover:bg-rose-700 text-[11px] font-semibold cursor-pointer"
                                >
                                  Hapus
                                </button>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-xs text-slate-400">Belum ada konten.</p>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB GOOGLE ADSENSE & MONETISASI CUAN */}
                {activeTab === 'adsense' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div>
                        <h2 className="text-lg font-bold font-grotesk">
                          💰 Pengaturan Google AdSense &amp; Kesiapan Monetisasi
                        </h2>
                        <p className="text-xs text-slate-400">
                          Pasang Publisher ID Google AdSense Anda (`ca-pub-...`) dan pantau syarat kelulusan review Google AdSense tanpa merusak estetika Bento.
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold">
                        Skor Kesiapan AdSense: {adsenseReadiness.score}%
                      </span>
                    </div>

                    {/* Checklist Kelayakan Google AdSense */}
                    <div className="mb-5 rounded-2xl bg-[#0f2334] border border-emerald-400/30 p-4">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 mb-2.5">
                        ✅ Audit Otomatis Syarat Kelulusan Google AdSense
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {adsenseReadiness.checks.map((chk) => (
                          <div
                            key={chk.id}
                            className={`rounded-xl p-2.5 border text-xs flex items-start gap-2 ${
                              chk.passed
                                ? 'bg-emerald-950/35 border-emerald-400/30 text-emerald-100'
                                : 'bg-amber-950/35 border-amber-400/30 text-amber-100'
                            }`}
                          >
                            <span className="text-sm leading-none mt-0.5">
                              {chk.passed ? '✅' : '⚠️'}
                            </span>
                            <div>
                              <div className="font-bold">{chk.label}</div>
                              <div className="text-[11px] opacity-80 mt-0.5">{chk.detail}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Form Konfigurasi AdSense */}
                    <form onSubmit={handleSaveAdsense} className="space-y-3.5 bg-[#0f2334]/80 border border-sky-200/15 p-4 rounded-2xl">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                          <label htmlFor="ads_pub_id" className="block text-[11px] font-bold text-sky-200 mb-1">
                            Google AdSense Publisher ID (Format: ca-pub-XXXXXXXXXXXXXXXX)
                          </label>
                          <input
                            id="ads_pub_id"
                            value={adsenseForm.publisherId}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, publisherId: e.target.value }))
                            }
                            placeholder="ca-pub-1234567890123456"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/25 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label htmlFor="ads_header_slot" className="block text-[11px] text-sky-200 mb-1">
                            Ad Slot ID — Banner Atas / Beranda (Opsional)
                          </label>
                          <input
                            id="ads_header_slot"
                            value={adsenseForm.headerSlotId}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, headerSlotId: e.target.value }))
                            }
                            placeholder="Contoh: 1234567890"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label htmlFor="ads_article_slot" className="block text-[11px] text-sky-200 mb-1">
                            Ad Slot ID — Di Dalam Artikel &amp; Bacaan (High CTR)
                          </label>
                          <input
                            id="ads_article_slot"
                            value={adsenseForm.inArticleSlotId}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, inArticleSlotId: e.target.value }))
                            }
                            placeholder="Contoh: 2345678901"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white font-mono"
                          />
                        </div>
                        <div>
                          <label htmlFor="ads_footer_slot" className="block text-[11px] text-sky-200 mb-1">
                            Ad Slot ID — Banner Bawah / Footer
                          </label>
                          <input
                            id="ads_footer_slot"
                            value={adsenseForm.footerSlotId}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, footerSlotId: e.target.value }))
                            }
                            placeholder="Contoh: 3456789012"
                            className="w-full px-3 py-2 rounded-xl bg-[#06111c] border border-sky-200/20 text-xs text-white font-mono"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-sky-200/15">
                        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={adsenseForm.enabled}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, enabled: e.target.checked }))
                            }
                            className="rounded accent-emerald-400"
                          />
                          <span>Aktifkan Penayangan Unit Iklan Google AdSense di Website</span>
                        </label>
                        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={adsenseForm.autoAds}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({ ...prev, autoAds: e.target.checked }))
                            }
                            className="rounded accent-emerald-400"
                          />
                          <span>Aktifkan Skrip Google Auto Ads Otomatis (Direkomendasikan)</span>
                        </label>
                        <label className="flex items-center gap-2.5 text-xs cursor-pointer">
                          <input
                            type="checkbox"
                            checked={adsenseForm.showPlaceholderWhenEmpty}
                            onChange={(e) =>
                              setAdsenseForm((prev) => ({
                                ...prev,
                                showPlaceholderWhenEmpty: e.target.checked,
                              }))
                            }
                            className="rounded accent-emerald-400"
                          />
                          <span>
                            Tampilkan Kartu Sponsor Edukasi Elegan saat Slot AdSense belum terisi iklan
                          </span>
                        </label>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2">
                        <button
                          type="submit"
                          className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold cursor-pointer"
                        >
                          💾 Simpan Pengaturan Google AdSense
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      {/* PREVIEW MODAL BERKAS BRANKAS (FOTO / PDF / DOKUMEN / CATATAN) */}
      {previewVaultItem && (
        <div
          id="vaultPreviewModal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewVaultItem(null);
          }}
          className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-md p-4 overflow-y-auto flex items-center justify-center"
        >
          <div className="w-full max-w-3xl rounded-3xl bg-[#0d1c2b] text-white border border-sky-200/25 p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
            <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div className="min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-300">
                  {previewVaultItem.category} · {previewVaultItem.kind.toUpperCase()}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold truncate mt-0.5">
                  {previewVaultItem.title}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {previewVaultItem.fileName || 'Tanpa nama file'}
                  {previewVaultItem.sizeBytes > 0
                    ? ` · ${formatFileSize(previewVaultItem.sizeBytes)}`
                    : ''}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup Preview Berkas"
                onClick={() => setPreviewVaultItem(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center font-bold shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl bg-[#06111c] border border-white/10 p-3 max-h-[62vh] overflow-y-auto">
              {(previewVaultItem.kind === 'photo' ||
                previewVaultItem.dataUrl.startsWith('data:image/') ||
                previewVaultItem.mimeType.startsWith('image/')) &&
              sanitizeVaultHref(previewVaultItem.dataUrl) ? (
                <img
                  src={sanitizeVaultHref(previewVaultItem.dataUrl)}
                  alt={previewVaultItem.title}
                  className="max-h-[55vh] mx-auto rounded-xl object-contain"
                />
              ) : (previewVaultItem.mimeType === 'application/pdf' ||
                  previewVaultItem.dataUrl.startsWith('data:application/pdf') ||
                  previewVaultItem.fileName.toLowerCase().endsWith('.pdf')) &&
                (previewVaultItem.dataUrl.startsWith('data:application/pdf') ||
                  /^https?:\/\//i.test(previewVaultItem.dataUrl.trim())) ? (
                <iframe
                  title={previewVaultItem.title}
                  src={sanitizeVaultHref(previewVaultItem.dataUrl)}
                  className="w-full h-[55vh] rounded-xl bg-white"
                />
              ) : previewVaultItem.dataUrl ? (
                <div className="p-4 text-center space-y-2">
                  <div className="text-3xl">📄</div>
                  <div className="text-xs font-bold text-sky-300">
                    {previewVaultItem.fileName || 'Dokumen Terlampir'}
                  </div>
                  <p className="text-[11px] text-slate-400 break-all max-w-lg mx-auto">
                    {previewVaultItem.dataUrl.startsWith('data:')
                      ? 'File dokumen tersimpan aman di Brankas Data. Klik tombol Unduh di bawah untuk membuka di aplikasi Office/PDF.'
                      : sanitizeVaultHref(previewVaultItem.dataUrl) || 'Tautan tidak valid'}
                  </p>
                </div>
              ) : (
                <div className="p-4 text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                  {previewVaultItem.notes || 'Tidak ada catatan teks.'}
                </div>
              )}
            </div>

            {previewVaultItem.notes && previewVaultItem.dataUrl && (
              <div className="rounded-xl bg-[#06111c]/80 border border-white/10 p-3 text-xs text-slate-300 whitespace-pre-line">
                {previewVaultItem.notes}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleDownloadVaultItem(previewVaultItem)}
                className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                ⬇ Unduh / Buka Berkas
              </button>
              <button
                type="button"
                onClick={() => setPreviewVaultItem(null)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM CONFIRM DIALOG */}
      {pendingDelete && (
        <div
          id="confirmModal"
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#0d1c2b] text-white border border-sky-200/25 p-5 shadow-2xl">
            <h3 className="text-base font-bold mb-2">Konfirmasi Hapus</h3>
            <p id="confirmMessage" className="text-xs text-slate-300 leading-relaxed mb-5">
              {pendingDelete.kind === 'vault'
                ? 'Hapus berkas ini secara permanen dari Brankas Data?'
                : 'Hapus konten ini secara permanen?'}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                id="confirmCancelBtn"
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                id="confirmOkBtn"
                onClick={() => {
                  if (pendingDelete.kind === 'vault') {
                    onDeleteVaultItem(pendingDelete.id);
                    onToast('Berkas Brankas dihapus');
                  } else {
                    onDeleteContent(pendingDelete.kind, pendingDelete.id);
                    onToast('Konten dihapus');
                  }
                  setPendingDelete(null);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
