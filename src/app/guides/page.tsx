import { BookOpen } from "lucide-react";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { GuideExplorer } from "@/components/guide-explorer";
import { GuideResults } from "@/components/guide-results";
import { type CatalogueGuide, getGuideCard } from "@/content/catalogue";
import { guideLessons, guides } from "@/content/guides";
import { pageMetadata } from "@/lib/site";

const description = "Find engineering guides and practical lessons by keyword, area, or topic. Browse SEO, security, React builds, analytics, storage, and identity.";

export const metadata = pageMetadata({ title: "Engineering guides", description, path: "/guides" });

const catalogue: CatalogueGuide[] = guides.map((guide) => ({
  card: getGuideCard(guide),
  shortTitle: guide.shortTitle,
  description: guide.description,
  lessons: guideLessons(guide).map(({ slug, title, summary, tags }) => ({ slug, title, summary, tags })),
}));

export default function GuidesPage() {
  return (
    <div className="shell guide-page explorer-page">
      <Breadcrumbs items={[{ label: "Guides", path: "/guides" }]} />
      <header className="page-heading">
        <span className="topic-icon"><BookOpen size={25} aria-hidden="true" /></span>
        <h1>Engineering guides</h1>
        <p className="page-intro">Find a guide or jump straight to the lesson you need.</p>
      </header>
      <Suspense fallback={<GuideResults results={catalogue.map(({ card }) => ({ card, lessons: [] }))} />}>
        <GuideExplorer catalogue={catalogue} />
      </Suspense>
    </div>
  );
}
