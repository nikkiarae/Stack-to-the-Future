import type { CodeExample } from "../types";

export const seoExamples = {
  "noindex-tags": {
    file: "src/components/SearchVisibility.tsx",
    note: "React 19 with server rendering or pre-rendering. Render this in the page tree so the directive is present in the initial HTML.",
    code: `export function SearchVisibility({ indexable }: { indexable: boolean }) {
  return indexable ? null : <meta name="robots" content="noindex" />;
}`,
  },
  "xml-sitemap": {
    file: "server/sitemap.ts",
    note: "Server TypeScript. Pass the canonical URLs from your route catalogue and serve the result at /sitemap.xml with an application/xml content type.",
    code: `export function sitemap(urls: readonly URL[]) {
  const items = urls.map((url) => {
    const loc = url.href.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    return "<url><loc>" + loc + "</loc></url>";
  });

  return '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    items.join("") + "</urlset>";
}`,
  },
  "canonical-tags": {
    file: "src/components/Canonical.tsx",
    note: "React 19 with server rendering or pre-rendering. Pass the page’s preferred public path. Use the same URL in links and the sitemap.",
    code: `export function Canonical({ path, origin }: { path: string; origin: string }) {
  const canonical = new URL(path, origin);
  canonical.hash = "";
  return <link rel="canonical" href={canonical.href} />;
}`,
  },
  "search-console": {
    file: "src/components/SearchConsoleVerification.tsx",
    note: "React 19 with server rendering or pre-rendering. Render once in the homepage HTML when using URL-prefix property verification.",
    code: `export function SearchConsoleVerification({ token }: { token?: string }) {
  if (!token) return null;
  return <meta name="google-site-verification" content={token} />;
}`,
  },
  "robots-txt": {
    file: "vite.config.ts",
    note: "Vite + React. Merge this plugin into the existing config. On a static host, the generated file is served at /robots.txt.",
    code: `import type { Plugin } from "vite";

export function robotsFile(origin: string): Plugin {
  return {
    name: "public-robots",
    generateBundle() {
      const sitemap = new URL("/sitemap.xml", origin);
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: ["User-agent: *", "Allow: /", "Sitemap: " + sitemap.href, ""].join("\\n"),
      });
    },
  };
}

// Add robotsFile("https://example.com") to the config’s plugins array.`,
  },
  "meta-titles": {
    file: "src/components/PageTitle.tsx",
    note: "React 19 with server rendering or pre-rendering. Give each public route a descriptive title in its initial HTML.",
    code: `export function PageTitle({ label }: { label: string }) {
  return <title>{label + " | Example Co"}</title>;
}`,
  },
  "meta-descriptions": {
    file: "src/components/PageDescription.tsx",
    note: "React 19 with server rendering or pre-rendering. Pass a unique description from the data for each route.",
    code: `export function PageDescription({ summary }: { summary: string }) {
  return <meta name="description" content={summary} />;
}`,
  },
  "open-graph-image": {
    file: "src/components/ShareImage.tsx",
    note: "React 19 with server rendering or pre-rendering. Use an absolute HTTPS image URL that share crawlers can open.",
    code: `export function ShareImage({ image, alt }: { image: URL; alt: string }) {
  return (
    <>
      <meta property="og:image" content={image.href} />
      <meta property="og:image:alt" content={alt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={image.href} />
    </>
  );
}`,
  },
  "schema-markup": {
    file: "src/components/SiteStructuredData.tsx",
    note: "React 19 with server rendering or pre-rendering. Use a real website name and canonical HTTPS URL. Escaping < keeps JSON from closing the script tag.",
    code: `export function SiteStructuredData({ name, url }: { name: string; url: string }) {
  const data = { "@context": "https://schema.org", "@type": "WebSite", name, url };
  const json = JSON.stringify(data).replace(/</g, "\\\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}`,
  },
  "image-alt-text": {
    file: "src/components/Forecast.tsx",
    note: "React. Describe an informative image. Leave alt empty for the decorative divider.",
    code: `export function Forecast() {
  return (
    <figure>
      <img src="/weather-chart.png" alt="Rain increases from 10% to 60% by 4 pm." />
      <img src="/divider.png" alt="" />
      <figcaption>Hourly forecast</figcaption>
    </figure>
  );
}`,
  },
  "broken-links": {
    file: "scripts/check-links.ts",
    note: "Node.js TypeScript. Run against routes on your own production preview. This smoke check covers HTTP responses. Check page anchors separately.",
    code: `const origin = "http://localhost:4173";

for (const path of ["/", "/guides", "/guides/seo"]) {
  const response = await fetch(new URL(path, origin));
  if (!response.ok) throw new Error(path + " returned " + response.status);
}

export {};`,
  },
  "header-hierarchy": {
    file: "src/pages/GuidePage.tsx",
    note: "React. Match the heading level to the outline. Styling belongs in CSS.",
    code: `export function GuidePage() {
  return (
    <main>
      <h1>Browser storage</h1>
      <section>
        <h2>Storage options</h2>
        <h3>localStorage</h3>
        <p>Save a small preference between visits.</p>
      </section>
    </main>
  );
}`,
  },
  "backlink-strategy": {
    file: "src/components/CitationDetails.tsx",
    note: "React. Make a useful resource easy to cite. The component provides a stable citation link; earning backlinks also takes publishing and outreach.",
    code: `export function CitationDetails({ url }: { url: URL }) {
  return (
    <section id="cite">
      <h2>Cite this checklist</h2>
      <p>Technical SEO checklist, Example Co.</p>
      <a href={url.href}>{url.href}</a>
    </section>
  );
}`,
  },
  "url-slugs": {
    file: "src/content/routes.ts",
    note: "TypeScript. Store stable route identifiers explicitly. The URL can stay the same when a title changes.",
    code: `export const topics = [
  { slug: "browser-storage", title: "Choose browser storage" },
  { slug: "technical-seo", title: "Technical SEO" },
] as const;

export function topicPath(slug: (typeof topics)[number]["slug"]) {
  return "/guides/" + slug;
}`,
  },
  "internal-links": {
    file: "src/components/RelatedGuides.tsx",
    note: "React. Use a normal navigable link. A router link should also render an anchor with an href.",
    code: `export function RelatedGuides() {
  return (
    <nav aria-label="Related guides">
      <a href="/guides/seo/canonical-tags">Choose a canonical URL</a>
    </nav>
  );
}`,
  },
  "single-h1": {
    file: "src/pages/ToolsPage.tsx",
    note: "React. Make the page’s main heading describe what the reader came to find.",
    code: `export function ToolsPage() {
  return (
    <main>
      <h1>Developer tools</h1>
      <section><h2>Browser tools</h2></section>
    </main>
  );
}`,
  },
  "core-web-vitals": {
    file: "src/performance/report-vitals.ts",
    note: "React client entry point. Install web-vitals and call reportVitals once after any relevant analytics choice has been applied. The sender is your approved telemetry function.",
    code: `import { onCLS, onINP, onLCP, type Metric } from "web-vitals";

type Send = (data: { name: string; value: number; id: string }) => void;

export function reportVitals(send: Send) {
  const report = ({ name, value, id }: Metric) => send({ name, value, id });
  onLCP(report);
  onINP(report);
  onCLS(report);
}`,
  },
  "https": {
    file: "scripts/check-https.ts",
    note: "Node.js TypeScript. Run after configuring the redirect on your host. The test checks that its HTTP URL redirects to the exact HTTPS destination.",
    code: `export async function checkHttps(host: string) {
  const response = await fetch("http://" + host + "/guides", { redirect: "manual" });
  const location = response.headers.get("location");

  if (![301, 308].includes(response.status) || location !== "https://" + host + "/guides") {
    throw new Error("Expected a permanent redirect to HTTPS.");
  }
}`,
  },
  "image-compression": {
    file: "src/components/HeroImage.tsx",
    note: "React. Export the 480px and 960px WebP variants first. Keep the dimensions in the same aspect ratio so the browser reserves space.",
    code: `export function HeroImage() {
  return (
    <img
      src="/images/guide-960.webp"
      srcSet="/images/guide-480.webp 480w, /images/guide-960.webp 960w"
      sizes="(max-width: 600px) 100vw, 600px"
      width={960}
      height={540}
      alt="Three connected steps in the signup flow"
    />
  );
}`,
  },
  "mobile-responsiveness": {
    file: "src/components/TopicGrid.tsx",
    note: "React. This layout adds columns only when there’s room for them. Test real content at narrow widths and with text zoom.",
    code: `import type { ReactNode } from "react";

export function TopicGrid({ children }: { children: ReactNode }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
      gap: "1rem",
    }}>
      {children}
    </div>
  );
}`,
  },
} satisfies Record<string, CodeExample>;
