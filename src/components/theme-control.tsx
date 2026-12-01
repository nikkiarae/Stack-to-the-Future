"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { darkModeQuery, parseTheme, type ThemePreference, themeStorageKey } from "@/lib/theme";

const themeChange = "stack-theme-change";

function getPreference() {
  return parseTheme(document.documentElement.dataset.themePreference);
}

function applyTheme(preference: ThemePreference) {
  const root = document.documentElement;
  root.dataset.themePreference = preference;
  root.dataset.theme = preference === "system"
    ? (matchMedia(darkModeQuery).matches ? "dark" : "light")
    : preference;
}

function subscribe(notify: () => void) {
  const system = matchMedia(darkModeQuery);
  const systemChanged = () => {
    if (getPreference() === "system") applyTheme("system");
  };
  const storageChanged = (event: StorageEvent) => {
    if (event.key !== themeStorageKey && event.key !== null) return;
    applyTheme(parseTheme(event.newValue));
    notify();
  };

  systemChanged();
  system.addEventListener("change", systemChanged);
  window.addEventListener("storage", storageChanged);
  window.addEventListener(themeChange, notify);

  return () => {
    system.removeEventListener("change", systemChanged);
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener(themeChange, notify);
  };
}

function changeTheme(preference: ThemePreference) {
  applyTheme(preference);
  try {
    if (preference === "system") localStorage.removeItem(themeStorageKey);
    else localStorage.setItem(themeStorageKey, preference);
  } catch {
    // The preference still applies for the current page.
  }
  window.dispatchEvent(new Event(themeChange));
}

export function ThemeControl() {
  const preference = useSyncExternalStore<ThemePreference>(subscribe, getPreference, () => "system");

  const Icon = { system: Monitor, light: Sun, dark: Moon }[preference];

  return (
    <label className="theme-control" title="Colour theme">
      <Icon size={19} aria-hidden="true" />
      <span aria-hidden="true">Theme</span>
      <select aria-label="Colour theme" value={preference} onChange={(event) => changeTheme(parseTheme(event.currentTarget.value))}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
