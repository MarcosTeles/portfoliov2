import type { Lang } from '../i18n/ui';

const IGNORE_KEY = 'mt_ignore_analytics';
const ATTR_KEY = 'mt_attribution_v1';

interface AttributionData {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  initial_referrer?: string;
  landing_path?: string;
}

type PostHogClient = typeof import('posthog-js').default;

let clientPromise: Promise<PostHogClient | null> | null = null;

export function syncSelfTrafficFlag(search: string = window.location.search): boolean {
  try {
    const params = new URLSearchParams(search);
    const flag = params.get('internal');
    if (flag === '1') {
      localStorage.setItem(IGNORE_KEY, '1');
    } else if (flag === '0') {
      localStorage.removeItem(IGNORE_KEY);
    }
    return localStorage.getItem(IGNORE_KEY) === '1';
  } catch {
    return false;
  }
}

export function captureAttribution(): AttributionData {
  try {
    const existingRaw = sessionStorage.getItem(ATTR_KEY);
    const existing: AttributionData = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);
    const updated: AttributionData = { ...existing };

    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const) {
      const val = params.get(key);
      if (val) updated[key] = val;
    }

    if (!updated.initial_referrer && document.referrer) {
      updated.initial_referrer = document.referrer;
    }
    if (!updated.landing_path) {
      updated.landing_path = window.location.pathname;
    }

    sessionStorage.setItem(ATTR_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return {};
  }
}

async function getClient(): Promise<PostHogClient | null> {
  if (typeof window === 'undefined') return null;
  const apiKey = import.meta.env.PUBLIC_POSTHOG_KEY;
  if (!apiKey || syncSelfTrafficFlag()) return null;

  if (!clientPromise) {
    clientPromise = import('posthog-js')
      .then((mod) => {
        const ph = mod.default;
        const apiHost = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';
        ph.init(apiKey, {
          api_host: apiHost,
          person_profiles: 'identified_only',
          capture_pageview: true,
          capture_pageleave: true,
          autocapture: true,
          session_recording: {
            maskAllInputs: false,
          },
        });
        const attr = captureAttribution();
        if (Object.keys(attr).length > 0) {
          ph.register(attr);
        }
        return ph;
      })
      .catch(() => null);
  }
  return clientPromise;
}

export function initAnalytics(): void {
  if (typeof window === 'undefined') return;
  syncSelfTrafficFlag();
  captureAttribution();
  void getClient();
}

async function capture(event: string, properties?: Record<string, unknown>): Promise<void> {
  const client = await getClient();
  if (!client) return;
  client.capture(event, properties);
}

export function trackCaseOpened(slug: string, lang: Lang): void {
  void capture('case_opened', { slug, lang });
}

export function trackScrollDepth(slug: string, percent: 25 | 50 | 75 | 100): void {
  void capture('case_scroll_depth', { slug, percent });
}

export function trackLanguageSwitched(from: Lang, to: Lang, path: string): void {
  void capture('language_switched', { from, to, path });
}

export function trackThemeToggled(nextScheme: 'light' | 'dark' | 'system'): void {
  void capture('theme_toggled', { scheme: nextScheme });
}

export function trackResumePdfDownloaded(lang: Lang): void {
  void capture('resume_pdf_downloaded', { lang });
}

export function trackGalleryLightboxOpened(itemId: string, lang: Lang): void {
  void capture('gallery_lightbox_opened', { item_id: itemId, lang });
}
