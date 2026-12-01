import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Image from "next/image";
import { SiteTelemetry } from "@/components/site-telemetry";
import { ThemeControl } from "@/components/theme-control";
import { themeBootstrap } from "@/lib/theme";
import { indexable, siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const bodyFont = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const displayFont = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const verification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: true },
  verification: indexable && verification ? { google: verification } : undefined,
};

function Wordmark() {
  return (
    <Link href="/" className="wordmark">
      <span className="brand-icon">
        <Image src="/brand/stack-mark.svg" alt="" width={25} height={24} unoptimized />
      </span>
      {siteName}
    </Link>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning className={`${bodyFont.variable} ${displayFont.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootstrap }} /></head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="shell site-nav">
            <Wordmark />
            <nav aria-label="Main navigation" className="nav-links">
              <Link href="/guides">Guides</Link>
              <Link href="/tools">Tools</Link>
              <ThemeControl />
            </nav>
          </div>
        </header>
        <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Wordmark />
            <p>A practical software engineering field guide.</p>
          </div>
        </footer>
        {process.env.VERCEL_ENV === "production" && <SiteTelemetry />}
      </body>
    </html>
  );
}
