import Link from "next/link";
import { Braces, ListChecks, Network } from "lucide-react";
import { GuideCard } from "@/components/guide-card";
import { StructuredData } from "@/components/structured-data";
import { getGuideCard } from "@/content/catalogue";
import { findGuide, guideLessons, guides } from "@/content/guides";
import { absoluteUrl, pageMetadata, siteDescription, siteName } from "@/lib/site";

export const metadata = {
  ...pageMetadata({ title: siteName, description: siteDescription, path: "/" }),
  title: { absolute: siteName },
};

const approaches = [
  { title: "Work through a checklist", description: "Save your progress as you tackle a real engineering task.", href: "/guides/seo", Icon: ListChecks },
  { title: "Try the code", description: "Copy the TypeScript and see which file it belongs in.", href: "/guides/build-react-repos/bundle-output", Icon: Braces },
  { title: "Change a scenario", description: "Use an interactive diagram to see what changes and why.", href: "/guides/product-analytics/signup-funnels", Icon: Network },
];

const featured = ["ai-engineering", "server-client-components", "api-integrations"].flatMap((slug) => {
  const guide = findGuide(slug);
  return guide ? [getGuideCard(guide)] : [];
});
const lessonCount = guides.reduce((total, guide) => total + guideLessons(guide).length, 0);

function StackScene() {
  return (
    <div className="stack-scene" aria-hidden="true">
      <div className="stack-orbit stack-orbit-one" />
      <div className="stack-orbit stack-orbit-two" />
      <div className="stack-orbit stack-orbit-three" />
      <div className="stack-deck stack-deck-base" />
      <div className="stack-deck stack-deck-mid" />
      <div className="stack-deck stack-deck-top">
        <div className="stack-core" />
      </div>
      <div className="stack-spark stack-spark-peach" />
      <div className="stack-spark stack-spark-violet" />
    </div>
  );
}

export default function Home() {
  const url = absoluteUrl("/");

  return (
    <div className="landing">
      {url && <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: siteName, url, description: siteDescription }} />}
      <section className="future-hero" aria-labelledby="hero-heading">
        <div className="shell future-stage">
          <div className="future-copy">
            <p className="micro-label future-kicker">The software engineering field guide</p>
            <h1 id="hero-heading">Stack to the<br /> <span>Future.</span></h1>
            <p>Practical engineering checklists, code you can try, and diagrams that show how the pieces fit.</p>
            <div className="hero-actions">
              <Link className="action-link action-link-primary" href="/guides">Explore the guides</Link>
              <a className="action-link action-link-secondary" href="#how-it-works">See how it works</a>
            </div>
          </div>
          <StackScene />
          <p className="future-count"><strong>{guides.length} guides</strong><span />{lessonCount} lessons</p>
        </div>
      </section>
      <section className="landing-method" id="how-it-works" aria-labelledby="method-heading">
        <div className="shell method-inner">
          <div className="method-copy">
            <h2 id="method-heading">From a checklist to working code.</h2>
            <p>Start with what you need to check. Open a lesson when you want to understand it, see it in action, or test that your implementation works.</p>
          </div>
          <ul className="method-stack">
            {approaches.map(({ title, description, href, Icon }, index) => (
              <li key={title} className="stack-reveal" data-level={index}>
                <Link href={href} className="method-card pressable-card">
                  <span className="topic-icon"><Icon size={22} aria-hidden="true" /></span>
                  <span><strong>{title}</strong><span>{description}</span></span>
                  <span className="card-open" aria-hidden="true">Open example</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="shell landing-featured" id="guides" aria-labelledby="featured-heading">
        <div className="section-heading featured-heading">
          <div>
            <h2 id="featured-heading">Start with a guide</h2>
            <p>Choose a task you’re working on today.</p>
          </div>
          <Link className="action-link action-link-light" href="/guides">Browse all guides</Link>
        </div>
        <div className="catalogue-grid">
          {featured.map((guide) => <div className="stack-reveal" key={guide.slug}><GuideCard guide={guide} /></div>)}
        </div>
      </section>
    </div>
  );
}
