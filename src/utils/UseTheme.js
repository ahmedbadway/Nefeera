import { useSyncExternalStore } from "react";

/**
 * Light / dark theme, as a module-level store (same pattern as UseLanguage.js).
 *
 * The FIRST paint is not decided here. A tiny inline script in index.html sets
 * `data-theme` on <html> before the stylesheet applies, so a dark-mode visitor
 * never sees a flash of the light page. This module reads what that script
 * decided, and from then on owns changes.
 *
 * Precedence, in that script and here alike:
 *   1. the visitor's own choice, saved in localStorage
 *   2. `defaultTheme` in Config.js, when it is "light" or "dark"
 *   3. the device setting (prefers-color-scheme)
 *
 * Until the visitor picks a theme themselves, a change in the device setting
 * (phones switching to dark at sunset) is followed live.
 */

export const THEME_STORAGE_KEY = "nefeera:theme";
const THEMES = ["light", "dark"];

// Browser-chrome color per theme: the page surface, as hex, because the
// theme-color meta does not accept CSS variables.
const THEME_COLORS = { light: "#FAF9F4", dark: "#151B17" };

const listeners = new Set();

function readInitialTheme() {
  if (typeof document === "undefined") return "light";
  const fromScript = document.documentElement.dataset.theme;
  return THEMES.includes(fromScript) ? fromScript : "light";
}

function hasStoredChoice() {
  try {
    return THEMES.includes(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return false;
  }
}

let current = readInitialTheme();

function applyToDocument(theme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  // Two theme-color metas exist (one per media query) for the first paint;
  // once the theme is known, both carry it so the browser bar matches.
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", THEME_COLORS[theme]));
}

function setCurrent(theme) {
  if (theme === current) return;
  current = theme;
  applyToDocument(theme);
  listeners.forEach((notify) => notify());
}

export function setTheme(theme) {
  if (!THEMES.includes(theme)) return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Not stored; the choice still holds for this visit.
  }
  setCurrent(theme);
}

export function toggleTheme() {
  setTheme(current === "dark" ? "light" : "dark");
}

if (typeof window !== "undefined" && window.matchMedia) {
  applyToDocument(current);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener?.("change", (event) => {
    if (hasStoredChoice()) return;
    if (document.documentElement.dataset.themeSource !== "system") return;
    setCurrent(event.matches ? "dark" : "light");
  });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return current;
}

/** @returns {"light"|"dark"} */
export function useTheme() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
