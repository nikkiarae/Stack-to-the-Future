import Link from "next/link";
import { BookOpen, ChartNoAxesCombined, CheckCheck, Fingerprint, Package, PanelsTopLeft, Wrench } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { StructuredData } from "@/components/structured-data";
import { areaSlugs, areas } from "@/content/areas";
import { guides } from "@/content/guides";
import { absoluteUrl, pageMetadata, siteDescription, siteName } from "@/lib/site";

export const metadata = {
  ...pageMetadata({ title: siteName, description: siteDescription, path: "/" }),
  title: { absolute: siteName },
};

const referenceSteps = [
  { label: "Work through the checklist", detail: "Keep track of what you’ve covered.", Icon: CheckCheck },
  { label: "Open a lesson", detail: "See what it means and how to try it.", Icon: BookOpen },
  { label: "Verify your work", detail: "Use a practical test and the right tool.", Icon: Wrench },
];

const areaIcons = {
  frontend: PanelsTopLeft,
  delivery: Package,
  analytics: ChartNoAxesCombined,
  identity: Fingerprint,
};

export default function Home() {
  const url = absoluteUrl("/");

  return (
    <div className="shell home">
      {url && <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: siteName, url, description: siteDescription }} />}
      <section className="hero">
        <div className="hero-copy">
          <p className="micro-label hero-kicker">The software engineering field guide</p>
          <h1>Stack to the<br /> <span>Future.</span></h1>
          <p>Practical checklists, simple explanations, and tools to help you build with confidence.</p>
          <div className="hero-actions">
            <Link className="action-link action-link-primary" href="/guides/seo">Start with SEO</Link>
            <Link className="action-link action-link-secondary" href="/tools">Explore tools</Link>
          </div>
        </div>
        <nav className="hero-topics" aria-label="Browse by area">
          <h2>Browse by area</h2>
          <ul>
            {areaSlugs.map((area) => {
              const Icon = areaIcons[area];
              return (
                <li key={area}>
                  <Link href={`/areas/${area}`}><Icon size={20} aria-hidden="true" />{areas[area].title}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </section>
      <div className="home-bottom" id="guides">
        <section aria-labelledby="guides-heading">
          <div className="section-heading">
            <h2 id="guides-heading">Engineering guides</h2>
            <p>Pick a topic and go at your own pace.</p>
          </div>
          <div className="guide-cards">
            {guides.filter((guide) => !guide.area).map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
            {areaSlugs.map((area) => (
              <section className="guide-group" key={area} aria-labelledby={`${area}-guides-heading`}>
                <h3 id={`${area}-guides-heading`}><Link href={`/areas/${area}`}>{areas[area].title}</Link></h3>
                {guides.filter((guide) => guide.area === area).map((guide) => (
                  <GuideCard key={guide.slug} guide={guide} nested />
                ))}
              </section>
            ))}
          </div>
        </section>
        <section className="quick-start" aria-labelledby="quick-start-heading">
          <h2 id="quick-start-heading">How to use the guides</h2>
          <ul>
            {referenceSteps.map(({ label, detail, Icon }) => (
              <li key={label}>
                <Icon size={20} aria-hidden="true" />
                <div><strong>{label}</strong><p>{detail}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
