import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Layers3 } from "lucide-react";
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <header className="site-header">
          <div className="shell site-nav">
            <Link href="/" className="wordmark">
              <span className="brand-icon"><Layers3 size={21} aria-hidden="true" /></span>
              {siteName}
            </Link>
            <nav aria-label="Main navigation" className="nav-links">
              <Link href="/#guides">Guides</Link>
              <Link href="/tools">Tools</Link>
            </nav>
          </div>
        </header>
        <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <Link href="/" className="wordmark"><Layers3 size={20} aria-hidden="true" />{siteName}</Link>
            <p>A practical software engineering field guide.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
