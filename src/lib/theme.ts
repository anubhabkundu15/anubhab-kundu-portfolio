export const THEME_STORAGE_KEY = "anubhab-theme";

export type Theme = "light" | "dark";

/**
 * Runs before first paint (injected in the head of src/routes/__root.tsx) so the
 * chosen theme is on <html> before the page is visible: no light flash for a
 * returning visitor who picked dark, and no server/client mismatch.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}";var t=localStorage.getItem(k);if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}})();`;

export function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function writeTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Private-mode storage failures only cost persistence, not the switch itself.
  }
}
