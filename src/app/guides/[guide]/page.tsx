import type { Metadata } from "next";
import { GitBranch, ListChecks } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Checklist } from "@/components/checklist";
import { GuideDiagram } from "@/components/guide-diagram";
import { RelatedGuides } from "@/components/related-guides";
import { TopicLinks } from "@/components/topic-links";
import { StructuredData } from "@/components/structured-data";
import { findGuide, guideBreadcrumbs, guideLessons, guides } from "@/content/guides";
import { absoluteUrl, pageMetadata } from "@/lib/site";

type GuidePageProps = { params: Promise<{ guide: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ guide: slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const guide = findGuide((await params).guide);
  if (!guide) notFound();

  return pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = findGuide((await params).guide);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const url = absoluteUrl(path);
  const lessons = guideLessons(guide);
  const sections = guide.sections.map(({ slug, title, lessons }) => ({
    slug,
    title,
    lessons: lessons.map(({ slug, title, summary }) => ({ slug, title, summary })),
  }));

  return (
    <div className="shell guide-page">
      <Breadcrumbs items={guideBreadcrumbs(guide)} />
      {url && (
        <StructuredData data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: guide.title,
          description: guide.description,
          url,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: lessons.map((lesson, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: lesson.title,
              url: absoluteUrl(`${path}/${lesson.slug}`),
            })),
          },
        }} />
      )}
      <header className="page-heading">
        <span className="topic-icon"><ListChecks size={25} aria-hidden="true" /></span>
        <h1>{guide.title}</h1>
        <p className="page-intro">{guide.intro}</p>
        <TopicLinks topics={guide.tags} />
      </header>
      {guide.diagram && <div className="guide-master-diagram"><GuideDiagram id={guide.diagram} /></div>}
      <div className="guide-layout">
        <div className="guide-main">
          <Checklist guideSlug={guide.slug} sections={sections} />
        </div>
        <aside className="guide-aside" aria-label="Guide resources">
          <section className="panel chapter-panel">
            <h2>On this checklist</h2>
            <ul>
              {guide.sections.map((section) => (
                <li key={section.slug}><span>{section.title}</span><span>{section.lessons.length}</span></li>
              ))}
            </ul>
          </section>
          <RelatedGuides slugs={guide.relatedGuides} />
          {guide.repositoryUrl && <a className="action-link action-link-light" href={guide.repositoryUrl}><GitBranch size={18} aria-hidden="true" /> Guide repository</a>}
        </aside>
      </div>
    </div>
  );
}
