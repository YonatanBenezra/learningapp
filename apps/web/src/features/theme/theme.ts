export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";

export const THEME_KEY = "ai-warss-theme";
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

const listeners = new Set<() => void>();
let mediaBound = false;

function notifyThemeChange() {
  for (const listener of listeners) {
    listener();
  }
}

function systemTheme(): Theme {
  if (typeof window === "undefined") {
    return "dark";
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function ensureSystemListener() {
  if (mediaBound || typeof window === "undefined") {
    return;
  }
  mediaBound = true;
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    if (readThemePreference() === "system") {
      syncDom(systemTheme());
      notifyThemeChange();
    }
  });
}

export function resolveTheme(preference: ThemePreference): Theme {
  return preference === "system" ? systemTheme() : preference;
}

function writeThemeCookie(preference: ThemePreference) {
  if (typeof document === "undefined") {
    return;
  }
  document.cookie = `${THEME_KEY}=${encodeURIComponent(preference)};path=/;max-age=${THEME_COOKIE_MAX_AGE};samesite=lax`;
}

function syncDom(theme: Theme) {
  if (typeof document === "undefined") {
    return;
  }
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  const pageBg = theme === "dark" ? "#070e1e" : "#f4f4f2";
  root.style.backgroundColor = pageBg;
  document.body.style.backgroundColor = pageBg;
}

export function readThemePreference(): ThemePreference {
  if (typeof window === "undefined") {
    return "dark";
  }
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return "dark";
}

export function readTheme(): Theme {
  return resolveTheme(readThemePreference());
}

export function applyTheme(preference: ThemePreference) {
  ensureSystemListener();
  const resolved = resolveTheme(preference);
  syncDom(resolved);
  try {
    localStorage.setItem(THEME_KEY, preference);
  } catch {
    /* ignore */
  }
  writeThemeCookie(preference);
  notifyThemeChange();
}

export function subscribeTheme(listener: () => void) {
  ensureSystemListener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getThemeClientSnapshot(): Theme {
  return readTheme();
}

export function getThemePreferenceClientSnapshot(): ThemePreference {
  return readThemePreference();
}

export function getThemeServerSnapshot(): Theme {
  return "dark";
}

export function getThemePreferenceServerSnapshot(): ThemePreference {
  return "dark";
}
