import { trackThemeToggled } from './analytics';

export type ResolvedScheme = 'light' | 'dark';

const STORAGE_KEY = 'color-scheme';

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme(): ResolvedScheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredScheme(): ResolvedScheme | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function getRenderedScheme(): ResolvedScheme {
  return getStoredScheme() ?? getSystemScheme();
}

function syncMetaFromStorage(): void {
  const meta = getMetaElement();
  if (!meta) return;
  const stored = getStoredScheme();
  meta.content = stored ?? 'light dark';
  syncControlStates();
}

export function setThemePreference(target: ResolvedScheme): void {
  const system = getSystemScheme();
  const meta = getMetaElement();

  if (target === system) {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore blocked storage */
    }
    if (meta) meta.content = 'light dark';
    trackThemeToggled('system');
  } else {
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      /* ignore blocked storage */
    }
    if (meta) meta.content = target;
    trackThemeToggled(target);
  }
  syncControlStates();
}

export function toggleTheme(): void {
  const current = getRenderedScheme();
  const target: ResolvedScheme = current === 'dark' ? 'light' : 'dark';
  setThemePreference(target);
}

export function syncControlStates(): void {
  const rendered = getRenderedScheme();
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', rendered === 'dark' ? 'true' : 'false');
  });

  document.querySelectorAll<HTMLElement>('[data-theme-set]').forEach((btn) => {
    const val = btn.getAttribute('data-theme-set');
    const isActive = val === rendered;
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    btn.dataset.active = isActive ? 'true' : 'false';
  });
}

let initialized = false;

export function initThemeControls(): void {
  if (typeof window === 'undefined') return;
  syncMetaFromStorage();
  if (initialized) return;
  initialized = true;

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const toggleBtn = target.closest<HTMLElement>('[data-theme-toggle]');
    if (toggleBtn) {
      toggleTheme();
      return;
    }

    const setBtn = target.closest<HTMLElement>('[data-theme-set]');
    if (setBtn) {
      const choice = setBtn.getAttribute('data-theme-set');
      if (choice === 'light' || choice === 'dark') {
        setThemePreference(choice);
      }
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      syncMetaFromStorage();
    }
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    syncControlStates();
  });
}
