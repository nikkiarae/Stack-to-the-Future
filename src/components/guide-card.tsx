import { BookOpen, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { guideLessons } from "@/content/guides";
import type { Guide } from "@/content/types";

export function GuideCard({ guide, nested = false }: { guide: Guide; nested?: boolean }) {
  const Heading = nested ? "h4" : "h3";
  const Icon = guide.diagram === "access-flow" ? ShieldCheck : guide.diagram === "search-flow" ? Search : BookOpen;

  return (
    <article className="panel topic-card">
      <div className="topic-card-top">
        <span className="topic-icon"><Icon size={25} aria-hidden="true" /></span>
        <span className="topic-count">{guideLessons(guide).length} checkpoints</span>
      </div>
      <Heading className="topic-title"><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></Heading>
      <p>{guide.intro}</p>
    </article>
  );
}
