import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __deferredPwaPrompt?: BeforeInstallPromptEvent | null;
    __pwaInstalled?: boolean;
  }
}

export type InstallResult = 'accepted' | 'dismissed' | 'unavailable';

let swInitialized = false;
let isSwRegistered = false;
let globalDeferredPrompt: BeforeInstallPromptEvent | null = null;
let globalInstalled = false;
let globalListenersBound = false;

const swListeners = new Set<(ready: boolean) => void>();
const promptListeners = new Set<(prompt: BeforeInstallPromptEvent | null) => void>();
const installedListeners = new Set<(installed: boolean) => void>();

function notifySwReady(ready: boolean) {
  isSwRegistered = ready;
  swListeners.forEach((cb) => cb(ready));
}

function setGlobalPrompt(prompt: BeforeInstallPromptEvent | null) {
  globalDeferredPrompt = prompt;
  if (typeof window !== 'undefined') {
    window.__deferredPwaPrompt = prompt;
  }
  promptListeners.forEach((cb) => cb(prompt));
}

function setGlobalInstalled(installed: boolean) {
  globalInstalled = installed;
  if (typeof window !== 'undefined') {
    window.__pwaInstalled = installed;
  }
  installedListeners.forEach((cb) => cb(installed));
}

function bindGlobalPWAListeners() {
  if (globalListenersBound || typeof window === 'undefined') return;
  globalListenersBound = true;

  if (window.__deferredPwaPrompt) {
    globalDeferredPrompt = window.__deferredPwaPrompt;
  }
  if (window.__pwaInstalled) {
    globalInstalled = true;
  }

  const handleBeforeInstallPrompt = (e: Event) => {
    e.preventDefault();
    setGlobalPrompt(e as BeforeInstallPromptEvent);
  };

  const handlePromptReady = () => {
    if (window.__deferredPwaPrompt) {
      setGlobalPrompt(window.__deferredPwaPrompt);
    }
  };

  const handleAppInstalled = () => {
    setGlobalPrompt(null);
    setGlobalInstalled(true);
  };

  window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  window.addEventListener('ari-pwa-prompt-ready', handlePromptReady);
  window.addEventListener('appinstalled', handleAppInstalled);
  window.addEventListener('ari-pwa-installed', handleAppInstalled);
}

// Bind immediately at module load so early browser events are never missed.
bindGlobalPWAListeners();

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
    globalInstalled ||
    Boolean(window.__pwaInstalled)
  );
}

function detectIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function detectInAppBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  return /FBAN|FBAV|Instagram|Line\/|MicroMessenger|TikTok|BytedanceWebview|WhatsApp/i.test(ua);
}

function detectIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isTouchMac =
    window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
  return /iphone|ipad|ipod/.test(ua) || isTouchMac;
}

export function initPWAServiceWorker() {
  bindGlobalPWAListeners();
  if (swInitialized || typeof window === 'undefined') return;
  swInitialized = true;

  try {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          notifySwReady(true);
        }
      },
      onRegisterError() {
        notifySwReady(false);
      },
    });
  } catch {
    notifySwReady(false);
  }
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => (typeof window !== 'undefined' ? window.__deferredPwaPrompt || globalDeferredPrompt : null)
  );
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandalone());
  const [isIOS] = useState<boolean>(() => detectIOS());
  const [isInIframe] = useState<boolean>(() => detectIframe());
  const [isInAppBrowser] = useState<boolean>(() => detectInAppBrowser());
  const [swReady, setSwReady] = useState<boolean>(isSwRegistered);

  useEffect(() => {
    bindGlobalPWAListeners();

    // Sync any event captured before React mounted.
    if (window.__deferredPwaPrompt && window.__deferredPwaPrompt !== deferredPrompt) {
      setDeferredPrompt(window.__deferredPwaPrompt);
    }
    if (detectStandalone()) {
      setIsInstalled(true);
    }

    const onSwChange = (ready: boolean) => setSwReady(ready);
    const onPromptChange = (prompt: BeforeInstallPromptEvent | null) => setDeferredPrompt(prompt);
    const onInstalledChange = (installed: boolean) => setIsInstalled(installed);

    swListeners.add(onSwChange);
    promptListeners.add(onPromptChange);
    installedListeners.add(onInstalledChange);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => notifySwReady(true))
        .catch(() => {});
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setGlobalInstalled(true);
      }
    };
    mediaQuery.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      swListeners.delete(onSwChange);
      promptListeners.delete(onPromptChange);
      installedListeners.delete(onInstalledChange);
      mediaQuery.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, []);

  const install = async (): Promise<InstallResult> => {
    const promptEvent = globalDeferredPrompt || window.__deferredPwaPrompt;
    if (!promptEvent) return 'unavailable';

    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      // Chromium forbids reusing a consumed BeforeInstallPromptEvent.
      setGlobalPrompt(null);
      if (outcome === 'accepted') {
        setGlobalInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      setGlobalPrompt(null);
      return 'unavailable';
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isInIframe,
    isInAppBrowser,
    swReady,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
