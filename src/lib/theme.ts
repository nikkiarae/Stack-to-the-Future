export const themeStorageKey = "stack-to-the-future:theme";
export const darkModeQuery = "(prefers-color-scheme: dark)";

export type ThemePreference = "system" | "light" | "dark";

export function parseTheme(value: string | null | undefined): ThemePreference {
  return value === "light" || value === "dark" ? value : "system";
}

export const themeBootstrap = `(() => {
  let preference;
  try { preference = localStorage.getItem("${themeStorageKey}"); } catch {}
  if (preference !== "light" && preference !== "dark") preference = "system";
  const root = document.documentElement;
  root.dataset.themePreference = preference;
  root.dataset.theme = preference === "system"
    ? (matchMedia("${darkModeQuery}").matches ? "dark" : "light")
    : preference;
})();`;
