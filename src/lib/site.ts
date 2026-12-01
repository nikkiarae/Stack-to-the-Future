import type { Metadata } from "next";

export const siteName = "Stack to the Future";
export const siteDescription =
  "Practical software engineering checklists, plain-English explanations, and tools you can try as you build.";

const rawSiteUrl = process.env.SITE_URL?.trim();

function getSiteUrl() {
  if (!rawSiteUrl) return undefined;

  const url = new URL(rawSiteUrl);

  if (
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  ) {
    throw new Error("SITE_URL must be a public HTTPS origin with no path, query, or fragment.");
  }

  return url;
}

export const siteUrl = getSiteUrl();
export const indexable =
  Boolean(siteUrl) &&
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export function absoluteUrl(path: string) {
  return indexable && siteUrl ? new URL(path, siteUrl).href : undefined;
}

const socialImage = {
  url: "/share-card",
  width: 1200,
  height: 630,
  alt: "Stack to the Future, a practical guide to software engineering",
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: url
      ? {
          title,
          description,
          url,
          siteName,
          locale: "en_GB",
          type,
          images: [socialImage],
        }
      : undefined,
    twitter: url
      ? {
          card: "summary_large_image",
          title,
          description,
          images: [socialImage],
        }
      : undefined,
  };
}
