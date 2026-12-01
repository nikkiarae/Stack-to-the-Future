import type { Guide } from "./types";

export const buildGuide: Guide = {
  slug: "build-react-repos",
  tags: ["react", "typescript", "builds", "deployment", "testing"],
  title: "Compile and build React repositories",
  shortTitle: "React builds",
  description: "Learn how TypeScript checks, Vite bundling, production settings, and build verification work in a React repository.",
  intro: "Follow a React repository from source files to the folder your host serves.",
  area: "delivery",
  diagram: "build-flow",
  sections: [{
    slug: "production-build",
    title: "From source to production",
    lessons: [
      {
        slug: "type-checking",
        tags: ["react", "typescript", "builds"],
        title: "Type-check the repository",
        summary: "Catch mismatched types before handing the app to the bundler.",
        what: "TypeScript checks that each piece fits its contract. A component that asks for a number should receive a number.",
        why: "Vite can transform TypeScript without checking types. A working dev page or a generated bundle can still hide a type error.",
        implementation: ["Use the repo’s supported Node version. For npm repos, install the locked dependencies with npm ci before running the project’s type check.", "In a standard Vite React TypeScript starter with project references, use tsc -b. Put that check before the Vite build in CI."],
        checks: ["Confirm a wrong prop type fails type checking, then correct it and check again.", "Compare the repo’s build script with CI so both enforce the same checks."],
        related: ["bundle-output", "preview-build"],
        tools: ["typescript", "vite"],
        reading: { label: "Vite on transpilation and type checks", url: "https://vite.dev/guide/features.html#typescript" },
        demo: "build-flow",
        example: { file: "src/components/Total.tsx", note: "Vite + React. The prop contract catches a string passed as amount when you run the repo’s TypeScript check.", code: `type TotalProps = { amount: number };

export function Total({ amount }: TotalProps) {
  return <output>{amount.toFixed(2)}</output>;
}

// Renders: <Total amount={12.5} />
// TypeScript flags: <Total amount="12.5" />` },
      },
      {
        slug: "bundle-output",
        tags: ["react", "builds", "deployment"],
        title: "Bundle the production app",
        summary: "Turn the source and its dependencies into files that can be deployed.",
        what: "The bundler prepares an app for delivery. It transforms JSX and TypeScript and works out which code and assets each page needs.",
        why: "Browsers need runnable JavaScript, CSS, and assets. The build also provides a reproducible output for deployment.",
        implementation: ["Run npm run build for a standard Vite npm project. The build script commonly calls tsc -b and then vite build.", "Check the configured output directory, base URL, and generated assets. Publish the build output folder to your static host."],
        checks: ["Confirm dist contains index.html and its referenced assets.", "Inspect the production Network panel for missing assets and confirm lazy chunks load when their features open."],
        related: ["type-checking", "build-settings", "preview-build"],
        tools: ["vite", "chrome-devtools"],
        reading: { label: "Vite production builds", url: "https://vite.dev/guide/build" },
        example: { file: "vite.config.ts", note: "Vite + React. This is a minimal config for a root-hosted app. Set base to the intended path if the host serves it under a subdirectory.", code: `import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/",
  build: { outDir: "dist" },
});` },
      },
      {
        slug: "build-settings",
        tags: ["builds", "deployment", "security"],
        title: "Separate build settings from secrets",
        summary: "Choose which values can be baked into a browser bundle.",
        what: "A build setting is a value the build reads to decide what to produce. A public API address might be useful in the browser. A private API key belongs on the server.",
        why: "Vite exposes VITE_-prefixed variables to client code. A production build can hard-code those values, so changing the host variable later may require a rebuild.",
        implementation: ["Use mode-specific environment settings for public values and fail early when a required one is missing.", "Keep privileged credentials in a separate server environment. Publish placeholder names in an example env file."],
        checks: ["Build once with an intended test URL and once without it. The missing setting should fail early.", "Inspect the resulting browser assets using dummy markers to verify only public values appear."],
        related: ["bundle-output", "preview-build"],
        tools: ["vite", "chrome-devtools"],
        reading: { label: "Vite environment variables and modes", url: "https://vite.dev/guide/env-and-mode" },
        demo: "build-flow",
        example: { file: "vite.config.ts", note: "Vite + React. Merge this validation into your existing config. Set VITE_API_BASE_URL to a public HTTPS URL before building.", code: `import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const { VITE_API_BASE_URL } = loadEnv(mode, process.cwd(), "VITE_");
  if (!VITE_API_BASE_URL || new URL(VITE_API_BASE_URL).protocol !== "https:") {
    throw new Error("Set VITE_API_BASE_URL to a public HTTPS origin.");
  }
  return { plugins: [react()] };
});` },
      },
      {
        slug: "preview-build",
        tags: ["builds", "deployment", "testing"],
        title: "Verify the production build",
        summary: "Run the built files locally and check the same paths a visitor will use.",
        what: "A build preview serves the output you just created. It lets you try the packaged app after development shortcuts are gone.",
        why: "Refreshing a nested route, loading assets, and calling a real API can behave differently in a built app.",
        implementation: ["Run npm run preview after building in a standard Vite npm project. Check the homepage and at least one nested route with a hard refresh.", "Verify the final hosting rules separately. A client-routed SPA may need a host fallback for its page routes."],
        checks: ["Confirm a representative page renders when opened directly, then check Network for asset and API errors.", "Test the built flow against a production-like environment before publishing."],
        related: ["bundle-output", "build-settings"],
        tools: ["vite", "chrome-devtools"],
        reading: { label: "Vite static deployment and preview", url: "https://vite.dev/guide/static-deploy.html" },
        example: { file: "scripts/check-preview.ts", note: "Node.js 22. Run after starting Vite preview. This checks server responses; use a real browser to verify React rendering and navigation.", code: `const origin = "http://localhost:4173";

export async function checkPreview() {
  for (const path of ["/", "/settings"]) {
    const result = await fetch(new URL(path, origin));
    if (!result.ok) throw new Error(path + " returned " + result.status);
  }
}

void checkPreview();` },
      },
    ],
  }],
};

export const storageGuide: Guide = {
  slug: "browser-storage",
  tags: ["browser-storage", "cookies"],
  title: "Browser storage checklist",
  shortTitle: "Browser storage",
  description: "Compare localStorage, sessionStorage, cookies, and IndexedDB with React examples and practical browser tests.",
  intro: "Decide where a value should live based on who needs it and how long it should last.",
  area: "frontend",
  diagram: "storage-flow",
  sections: [{
    slug: "choose-storage",
    title: "Choose the right storage",
    lessons: [
      {
        slug: "local-storage",
        tags: ["browser-storage", "react"],
        title: "Save durable preferences with localStorage",
        summary: "Remember a small, non-sensitive value across visits.",
        what: "localStorage is a small drawer belonging to a website. The site can leave a preference there and read it when you come back.",
        why: "It works well for lightweight preferences. Scripts from the same origin can read it, and browsers can clear or restrict it.",
        implementation: ["Use a versioned key for a small preference. Guard reads and writes because storage can be unavailable.", "Read after mount if the same React component can render on a server."],
        checks: ["Reload and reopen the site in the same browser profile to check the preference.", "Delete the key in DevTools and confirm the app falls back cleanly."],
        related: ["session-storage", "cookies", "indexeddb"],
        tools: ["chrome-devtools"],
        reading: { label: "MDN localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
        demo: "storage-flow",
        example: { file: "src/hooks/useDensity.ts", note: "React. This preference is safe to expose to browser JavaScript. Save from an interaction and fall back to component state if storage fails.", code: `import { useEffect, useState } from "react";

const key = "preferences:density:v1";
type Density = "comfortable" | "compact";

export function useDensity() {
  const [density, setDensity] = useState<Density>("comfortable");
  useEffect(() => {
    try {
      if (localStorage.getItem(key) === "compact") setDensity("compact");
    } catch { /* Use the default. */ }
  }, []);

  function save(next: Density) {
    setDensity(next);
    try { localStorage.setItem(key, next); } catch { /* Keep in memory. */ }
  }
  return { density, save };
}` },
      },
      {
        slug: "session-storage",
        tags: ["browser-storage", "react"],
        title: "Keep a tab’s temporary state in sessionStorage",
        summary: "Restore a short-lived UI step during a reload in the same tab.",
        what: "sessionStorage is a small tray for the current tab. It normally stays during a reload and goes away when the page session ends.",
        why: "It suits temporary UI state like a wizard step. It is JavaScript-readable, so it is not a place for private credentials.",
        implementation: ["Save the smallest non-sensitive state you need and validate stored values before using them.", "Clear the key after completing the flow."],
        checks: ["Reload the same tab and check the restored step.", "Complete the flow and confirm that a fresh visit starts at the beginning."],
        related: ["local-storage", "cookies"],
        tools: ["chrome-devtools"],
        reading: { label: "MDN sessionStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage" },
        demo: "storage-flow",
        example: { file: "src/storage/checkout-step.ts", note: "React client helper. Call it from an effect or an event handler. Store the step number only.", code: `const key = "checkout:step:v1";

export function readStep(): 1 | 2 | 3 {
  try {
    const value = sessionStorage.getItem(key);
    return value === "2" ? 2 : value === "3" ? 3 : 1;
  } catch {
    return 1;
  }
}

export function saveStep(step: 1 | 2 | 3) {
  try { sessionStorage.setItem(key, String(step)); } catch { /* Optional. */ }
}` },
      },
      {
        slug: "cookies",
        tags: ["browser-storage", "cookies", "privacy"],
        title: "Use cookies when a request needs the value",
        summary: "Share a short value with the server under browser-controlled rules.",
        what: "A cookie is a small note the browser may send with requests that match its scope.",
        why: "A server can read eligible cookies before returning a page. Cookie attributes control expiry, access from scripts, and when browsers send them.",
        implementation: ["Choose a narrow scope and suitable expiry. Use a server-set HttpOnly cookie for a sensitive session identifier.", "Set Secure in production and choose SameSite for the app’s navigation and sign-in flow."],
        checks: ["Inspect the Set-Cookie response and the next request in DevTools.", "Test expiry and confirm the cookie appears only on the intended paths and origins."],
        related: ["local-storage", "session-storage"],
        tools: ["chrome-devtools", "postman"],
        reading: { label: "MDN HTTP cookies", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies" },
        demo: "storage-flow",
        example: { file: "server/preferences-cookie.ts", note: "Server TypeScript. Add the returned header to your preference response over HTTPS. A session cookie would also use HttpOnly and an opaque session ID.", code: `type Theme = "light" | "dark";

export function themeCookie(theme: Theme): string {
  return "theme=" + theme + "; Path=/; Secure; SameSite=Lax; Max-Age=2592000";
}` },
      },
      {
        slug: "indexeddb",
        tags: ["browser-storage", "database"],
        title: "Store larger offline data with IndexedDB",
        summary: "Use an asynchronous browser database for structured records.",
        what: "IndexedDB is a small database inside the browser. It can store many objects, instead of a few strings in a drawer.",
        why: "It helps with offline collections and larger data. Like other browser storage, it can be cleared or evicted.",
        implementation: ["Prefer a library such as idb for promise-based access. Define versioned stores and explicit upgrade behaviour.", "Plan how to recover from an empty store or a failed write. Keep a server copy when the data matters."],
        checks: ["Save a record, reload offline, and confirm it can be read.", "Clear site data and verify the app recovers through its intended sync or empty state."],
        related: ["local-storage", "session-storage"],
        tools: ["chrome-devtools"],
        reading: { label: "MDN IndexedDB", url: "https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API" },
        example: { file: "src/storage/offline-notes.ts", note: "React client helper. Install idb and call this after mount or from an event handler. Write only data your offline feature is allowed to retain.", code: `import { openDB, type DBSchema } from "idb";

type Note = { id: string; text: string };

interface OfflineNotes extends DBSchema {
  notes: { key: string; value: Note };
}

export async function saveNote(note: Note) {
  const db = await openDB<OfflineNotes>("offline-notes", 1, {
    upgrade(db) { db.createObjectStore("notes", { keyPath: "id" }); },
  });
  try { await db.put("notes", note); } finally { db.close(); }
}` },
      },
    ],
  }],
};
