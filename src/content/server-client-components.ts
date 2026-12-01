import type { Guide } from "./types";

export const renderingGuide: Guide = {
  slug: "server-client-components",
  title: "Server and Client Components checklist",
  shortTitle: "Server & Client Components",
  description: "Learn Server Components, Client Components, SSR, hydration, composition, streaming, caching, and server-side mutations in React.",
  intro: "Decide what belongs on the server, what belongs in the browser, and what information should cross that boundary.",
  area: "frontend",
  tags: ["react", "server", "client", "rendering", "typescript"],
  diagram: "rendering-flow",
  relatedGuides: ["browser-storage", "authorization", "api-integrations"],
  sections: [
    {
      slug: "component-boundaries",
      title: "Component boundaries",
      lessons: [
        {
          slug: "rendering-model",
          title: "Separate Server Components, SSR, and browser rendering",
          tags: ["react", "server", "client", "rendering"],
          summary: "Understand what creates the UI and where its code runs.",
          what: "Rendering creates UI from data. Server-side rendering produces initial HTML. A React Server Component runs outside the browser in a server-capable framework. A Client Component can produce initial HTML on the server and hydrate in the browser.",
          why: "These terms answer different questions. Knowing the difference helps you choose which code needs to ship and which code needs to run near the data.",
          implementation: ["In an RSC framework such as Next.js App Router, start with the default Server Component for data and static content.", "Choose Client Components for user input, browser APIs, and local state. In a standard React SPA, components run in the browser unless you add a separate server rendering setup."],
          checks: ["Load the page with client JavaScript disabled to inspect initial markup.", "Re-enable JavaScript and check which controls become interactive. Compare the browser bundle for pages that need different client code."],
          related: ["server-components", "client-components", "hydration"],
          tools: ["chrome-devtools"],
          reading: {
            label: "Next.js Server and Client Components",
            url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
          },
          example: {
            file: "server/render-preview.tsx",
            note: "React on Node.js. This renders initial HTML with react-dom/server. A framework supporting RSC adds a separate Server Component payload and bundling model.",
            code: `import { renderToString } from "react-dom/server";

export function renderTitle(title: string) {
  return renderToString(<h1>{title}</h1>);
}`,
          },
          demo: "rendering-flow",
        },
        {
          slug: "server-components",
          title: "Read data in Server Components",
          tags: ["react", "server", "rendering", "database"],
          summary: "Keep data reads and private infrastructure close to the server.",
          what: "A Server Component can read from server-accessible files, services, or a database and turn the result into UI before sending it to the browser.",
          why: "This can reduce browser JavaScript and keep credentials near the infrastructure. Anything returned in markup or passed to a Client Component can still reach the browser.",
          implementation: ["Use a server-side loader that authenticates and checks access where needed. Select only the fields the page requires.", "Pass public fields to interactive children as small props. Set explicit rendering and data freshness behaviour for your framework."],
          checks: ["Check initial HTML and client payloads for only the expected values.", "Open the page with permitted and unpermitted test accounts to verify the server boundary."],
          related: ["client-boundary", "data-caching", "server-writes"],
          tools: ["chrome-devtools"],
          reading: {
            label: "React Server Components",
            url: "https://react.dev/reference/rsc/server-components",
          },
          example: {
            file: "app/guides/page.tsx",
            note: "Next.js App Router. This async Server Component uses sample public rows. Replace readGuideTitles with your server-side data service.",
            code: `async function readGuideTitles() {
  return [{ id: "storage", title: "Browser storage" }];
}

export default async function GuideIndex() {
  const guides = await readGuideTitles();
  return <ul>{guides.map(({ id, title }) => <li key={id}>{title}</li>)}</ul>;
}`,
          },
          demo: "rendering-flow",
        },
        {
          slug: "client-components",
          title: "Use Client Components for interaction",
          tags: ["react", "client", "typescript"],
          summary: "Keep browser state and event handlers close to the controls that need them.",
          what: "A Client Component lets the browser handle clicks, typing, and state changes. In a Server Components framework the use client directive starts a client module boundary.",
          why: "Keeping the boundary small limits what the browser downloads. Components with only display logic can often stay on the server.",
          implementation: ["Mark the smallest useful interactive entry point with use client in an RSC framework.", "Keep event handlers, hooks, and browser APIs in the client module. A normal Vite React SPA can use the same hook without that directive."],
          checks: ["Check that clicks and keyboard input update the UI.", "Verify the rest of the page still renders its server content and avoids importing unnecessary browser bundles."],
          related: ["client-boundary", "composition", "hydration"],
          tools: ["chrome-devtools"],
          reading: {
            label: "React use client directive",
            url: "https://react.dev/reference/rsc/use-client",
          },
          example: {
            file: "app/guides/GuideCounter.tsx",
            note: "React. Keep use client in an RSC framework. The component body also works in a normal React SPA.",
            code: `"use client";

import { useState } from "react";

export function GuideCounter() {
  const [count, setCount] = useState(0);
  return (
    <button type="button" onClick={() => setCount((value) => value + 1)}>
      Read {count} guides
    </button>
  );
}`,
          },
          demo: "rendering-flow",
        },
        {
          slug: "client-boundary",
          title: "Pass browser-safe props across the boundary",
          tags: ["react", "client", "server", "security"],
          summary: "Design a small, serialisable representation for interactive components.",
          what: "The boundary is where the server gives the browser the values needed for a Client Component. A small object of strings and numbers is easy to send across it.",
          why: "Passing a server record unnecessarily can expose private fields or bring unsupported values into the payload.",
          implementation: ["Build a small view model that includes only needed fields. Ordinary callbacks and private service objects stay in their original runtime.", "React’s serialisation rules depend on its Server Components protocol. Check the supported types before relying on anything more complex than a simple data object."],
          checks: ["Inspect the browser’s network payload for the expected fields only.", "Add a test with a record containing a private value and verify the view model omits it."],
          related: ["server-components", "client-components", "composition"],
          tools: ["chrome-devtools", "typescript"],
          reading: {
            label: "React use client and serialisable props",
            url: "https://react.dev/reference/rsc/use-client",
          },
          example: {
            file: "src/data/guide-card-model.ts",
            note: "TypeScript. Call this mapper on the server before creating props for the interactive card.",
            code: `type GuideRecord = { id: string; title: string; internalNotes: string };

export function toGuideCardProps(record: GuideRecord) {
  return { id: record.id, title: record.title };
}`,
          },
        },
      ],
    },
    {
      slug: "rendering-data",
      title: "Composition, rendering & data",
      lessons: [
        {
          slug: "composition",
          title: "Compose interactive shells with server-rendered content",
          tags: ["react", "client", "server"],
          summary: "Pass an already composed server child into a Client Component as a slot.",
          what: "A Server Component can render content inside an interactive wrapper that lives in the browser. The wrapper decides how to show the content it receives.",
          why: "This lets you keep a small interactive boundary around a drawer, modal, or tab without moving the full data-reading subtree into the browser.",
          implementation: ["Compose the server child from a Server Component and pass it as children or another React node slot to the client wrapper.", "Put client providers around the smallest part of the tree that needs them. Keep server modules out of imports from client entry points."],
          checks: ["Open and close the client wrapper and check that its contents display correctly.", "Inspect the client module graph to confirm the private data-loading module stays on the server."],
          related: ["client-boundary", "client-components", "server-components"],
          tools: ["chrome-devtools"],
          reading: {
            label: "Next.js interleaving Server and Client Components",
            url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
          },
          example: {
            file: "app/components/Expandable.tsx",
            note: "Next.js App Router or React. Render Expandable from a Server Component and pass the already composed content as children.",
            code: `"use client";

import { useState, type ReactNode } from "react";

export function Expandable({ children }: { children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section>
      <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        Details
      </button>
      <div hidden={!expanded}>{children}</div>
    </section>
  );
}`,
          },
        },
        {
          slug: "hydration",
          title: "Match the first client render during hydration",
          tags: ["react", "client", "rendering", "testing"],
          summary: "Keep the initial browser render consistent with the HTML already on the page.",
          what: "Hydration is when React attaches the interactive component code to its initial HTML. The browser uses the markup already displayed while React sets up interactions.",
          why: "A difference in initial markup can cause warnings or a rebuild. Dates, random values, and browser-only data commonly produce differences.",
          implementation: ["Supply stable initial values to the client or read browser-only state after mount where needed.", "Use framework hydration entry points as documented. Check invalid HTML nesting and inconsistent formatting across time zones."],
          checks: ["Reload with a different browser locale and inspect warnings.", "Confirm the initial content is usable while the interactive value becomes available."],
          related: ["rendering-model", "client-components", "streaming"],
          tools: ["chrome-devtools"],
          reading: {
            label: "React hydrateRoot and mismatches",
            url: "https://react.dev/reference/react-dom/client/hydrateRoot",
          },
          example: {
            file: "src/components/TimeZoneLabel.tsx",
            note: "React. The server and browser start with the same placeholder. If using an RSC framework, put this component behind a client boundary.",
            code: `import { useEffect, useState } from "react";

export function TimeZoneLabel() {
  const [zone, setZone] = useState("Local time");
  useEffect(() => setZone(Intl.DateTimeFormat().resolvedOptions().timeZone), []);
  return <p>{zone}</p>;
}`,
          },
          demo: "rendering-flow",
        },
        {
          slug: "streaming",
          title: "Stream slower sections with Suspense",
          tags: ["react", "server", "rendering", "performance"],
          summary: "Let the page shell render while slower server content is loading.",
          what: "Streaming sends parts of a response as they become ready. A Suspense boundary can show a placeholder until a supported data source or component resolves.",
          why: "Readers can start using useful parts of the page while an independent section finishes. A boundary around too much content can keep everything waiting.",
          implementation: ["Group independent slow sections behind local Suspense boundaries. Use a framework or data source that supports streaming.", "Run truly independent fetches in parallel and show a small placeholder that preserves layout."],
          checks: ["Throttle a test API and confirm the shell and fallback appear before the slower result.", "Test the failure path and confirm the error boundary leaves nearby content usable."],
          related: ["hydration", "server-components", "data-caching"],
          tools: ["chrome-devtools"],
          reading: {
            label: "React Suspense",
            url: "https://react.dev/reference/react/Suspense",
          },
          example: {
            file: "app/metrics/page.tsx",
            note: "Next.js App Router. This streams a delayed sample section. Connect the slow module to your server data source in an application.",
            code: `import { Suspense } from "react";

export const dynamic = "force-dynamic";

async function Metric() {
  await new Promise<void>((resolve) => setTimeout(resolve, 500));
  return <p>68 lessons</p>;
}

export default function MetricsPage() {
  return (
    <main>
      <h1>Metrics</h1>
      <Suspense fallback={<p role="status">Loading the count…</p>}><Metric /></Suspense>
    </main>
  );
}`,
          },
        },
        {
          slug: "data-caching",
          title: "Choose how fresh server data needs to be",
          tags: ["react", "server", "rendering", "performance"],
          summary: "Give public and user-specific responses distinct caching rules.",
          what: "A cache keeps a previous response so the app can reuse work. A public guide title can usually be reused longer than a person’s account details.",
          why: "Choosing an explicit freshness policy helps avoid stale information and accidental reuse of private data between users.",
          implementation: ["Decide what can be shared and how soon it must update. Follow your framework’s caching mode and set the right cache policy.", "For per-user data, check the server request and prevent accidental shared caching. Invalidate the relevant cache after a public update where applicable."],
          checks: ["Update a public record and verify the intended freshness or invalidation.", "Switch between separate test accounts and inspect the returned HTML and data."],
          related: ["server-components", "server-writes", "streaming"],
          tools: ["chrome-devtools"],
          reading: {
            label: "Next.js fetching data",
            url: "https://nextjs.org/docs/app/getting-started/fetching-data",
          },
          example: {
            file: "server/fetching.ts",
            note: "Next.js server code. Use the public option only for a shared URL without user data. The private example still needs normal server authorisation.",
            code: `export async function fetchJson(url: URL, scope: "public" | "private") {
  const response = await fetch(url, {
    cache: scope === "public" ? "force-cache" : "no-store",
  });
  if (!response.ok) throw new Error("Could not load the requested data.");
  return response.json() as Promise<unknown>;
}`,
          },
        },
        {
          slug: "server-writes",
          title: "Send changes to the server and enforce permissions",
          tags: ["react", "server", "client", "authorization", "api"],
          summary: "Use the client for feedback and the server for durable writes.",
          what: "The browser can ask to save a value. The server checks who asked, which record they can change, and whether the submitted value is valid.",
          why: "A button or an optimistic update can make the UI feel quick, but the server owns what actually happened.",
          implementation: ["Use an authenticated API route or a framework server action. Validate input and check permission for the specific record on the server.", "Return a clear result and handle saving, success, and failure in the client. Reconcile optimistic state when a write fails."],
          checks: ["Try valid, invalid, and denied updates. Confirm rejected requests leave the stored value unchanged.", "Try a failed request in the UI and check that the pending indicator clears."],
          related: ["client-components", "data-caching", "client-boundary"],
          tools: ["postman"],
          reading: {
            label: "Next.js mutating data",
            url: "https://nextjs.org/docs/app/getting-started/mutating-data",
          },
          example: {
            file: "server/save-density.ts",
            note: "Server TypeScript. Load the actor from a trusted session before calling this function and scope the supplied write to that account.",
            code: `type Density = "compact" | "comfortable";
type Write = (userId: string, value: Density) => Promise<void>;

export async function saveDensity(userId: string | null, value: unknown, write: Write) {
  if (!userId) return new Response(null, { status: 401 });
  if (value !== "compact" && value !== "comfortable") {
    return Response.json({ error: "Invalid density" }, { status: 400 });
  }
  await write(userId, value);
  return Response.json({ saved: true });
}`,
          },
          demo: "rendering-flow",
        },
      ],
    },
  ],
};
