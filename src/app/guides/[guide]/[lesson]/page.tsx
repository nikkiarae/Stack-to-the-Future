import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ExternalLink, GitBranch, Network } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CodeExample } from "@/components/code-example";
import { GuideDiagram } from "@/components/guide-diagram";
import { LessonPrompt } from "@/components/lesson-prompt";
import { RelatedGuides } from "@/components/related-guides";
import { TopicLinks } from "@/components/topic-links";
import { StructuredData } from "@/components/structured-data";
import { findGuide, guideBreadcrumbs, guideLessons, guides } from "@/content/guides";
import { lessonExample } from "@/content/examples";
import { implementationPrompt } from "@/content/implementation-prompt";
import { tools } from "@/content/tools";
import { absoluteUrl, pageMetadata, siteName } from "@/lib/site";

type LessonPageProps = { params: Promise<{ guide: string; lesson: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.flatMap((guide) =>
    guideLessons(guide).map(({ slug }) => ({ guide: guide.slug, lesson: slug })),
  );
}

async function getLesson(params: LessonPageProps["params"]) {
  const { guide: guideSlug, lesson: lessonSlug } = await params;
  const guide = findGuide(guideSlug);
  if (!guide) notFound();

  const group = guide.sections.find(({ lessons }) => lessons.some(({ slug }) => slug === lessonSlug));
  const lesson = group?.lessons.find(({ slug }) => slug === lessonSlug);
  if (!group || !lesson) notFound();

  return { guide, group, lesson };
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { guide, lesson } = await getLesson(params);

  return pageMetadata({
    title: lesson.title,
    description: lesson.summary,
    path: `/guides/${guide.slug}/${lesson.slug}`,
    type: "article",
  });
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { guide, group, lesson } = await getLesson(params);
  const guidePath = `/guides/${guide.slug}`;
  const path = `${guidePath}/${lesson.slug}`;
  const url = absoluteUrl(path);
  const allLessons = guideLessons(guide);
  const example = lessonExample(guide.slug, lesson);
  const related = lesson.related.flatMap((slug) => {
    const entry = allLessons.find((otherLesson) => slug === otherLesson.slug);
    return entry ? [entry] : [];
  });

  return (
    <div className="shell guide-page">
      <Breadcrumbs items={[...guideBreadcrumbs(guide), { label: lesson.title, path }]} />
      {url && (
        <StructuredData data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: lesson.title,
          description: lesson.summary,
          mainEntityOfPage: url,
          image: absoluteUrl("/share-card"),
          inLanguage: "en-GB",
          isPartOf: { "@type": "WebSite", name: siteName, url: absoluteUrl("/") },
        }} />
      )}
      <div className="guide-layout lesson-layout">
        <article className="lesson-main">
          <header className="page-heading">
            <p className="micro-label page-kicker">{group.title}</p>
            <h1>{lesson.title}</h1>
            <p className="page-intro">{lesson.summary}</p>
            <TopicLinks topics={lesson.tags} />
            <a className="lesson-prompt-jump" href="#lesson-prompt">Implementation prompt</a>
          </header>
          <div className="lesson-content">
            <section className="plain-explanation">
              <h2>What it is</h2>
              <p>{lesson.what}</p>
            </section>
            <section>
              <h2>Why it matters</h2>
              <p>{lesson.why}</p>
            </section>
            {lesson.demo && <GuideDiagram id={lesson.demo} />}
            <section>
              <h2>How to implement it</h2>
              <ol className="step-list">
                {lesson.implementation.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </section>
            {lesson.terminal && (
              <section aria-labelledby="terminal-heading">
                <h2 id="terminal-heading">Try it in a terminal</h2>
                <ul className="terminal-steps">
                  {lesson.terminal.map(({ command, purpose }) => (
                    <li key={command}><code>{command}</code><p>{purpose}</p></li>
                  ))}
                </ul>
              </section>
            )}
            {example && <CodeExample example={example} />}
            <section>
              <h2>How to test it</h2>
              <ul className="step-list test-list">
                {lesson.checks.map((check) => <li key={check}>{check}</li>)}
              </ul>
            </section>
          </div>
        </article>
        <aside className="guide-aside lesson-aside" aria-label="Implementation prompt, related lessons and tools">
          <LessonPrompt prompt={implementationPrompt(lesson, example)} />
          {related.length > 0 && (
            <section className="panel related-panel">
              <h2><Network size={19} aria-hidden="true" /> How it connects</h2>
              <div className="connection-current">{lesson.title}</div>
              <ul className="connections">
                {related.map((entry) => (
                  <li key={entry.slug}><Link href={`${guidePath}/${entry.slug}`}>{entry.title}</Link></li>
                ))}
              </ul>
            </section>
          )}
          <section className="panel reading-panel">
            <h2><BookOpen size={19} aria-hidden="true" /> Tools & further reading</h2>
            <ul>
              {lesson.tools.map((id) => (
                <li key={id}><a href={tools[id].url}>{tools[id].name}<ExternalLink size={15} aria-hidden="true" /></a></li>
              ))}
              <li><a href={lesson.reading.url}>{lesson.reading.label}<ExternalLink size={15} aria-hidden="true" /></a></li>
              {lesson.repositoryUrl && <li><a href={lesson.repositoryUrl}>Example repository<GitBranch size={15} aria-hidden="true" /></a></li>}
            </ul>
          </section>
          <RelatedGuides slugs={guide.relatedGuides} />
          <Link className="action-link action-link-light" href={guidePath}>Back to the checklist</Link>
        </aside>
      </div>
    </div>
  );
}
