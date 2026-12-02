import { Container, GitBranch, Blocks, BookOpen, Cable, Sparkles, ChartNoAxesCombined, Database, Fingerprint, Package, Search, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { catalogueAreaLabel, type GuideCardData } from "@/content/catalogue";
import { tags } from "@/content/tags";

const icons = {
  seo: Search,
  "frontend-security": ShieldCheck,
  "browser-storage": Database,
  "build-react-repos": Package,
  "product-analytics": ChartNoAxesCombined,
  authentication: Fingerprint,
  authorization: ShieldCheck,
  "ai-engineering": Sparkles,
  "server-client-components": Blocks,
  "api-integrations": Cable,
  git: GitBranch,
  "docker-orchestration": Container,
};

export function GuideCard({ guide, heading = "h3" }: { guide: GuideCardData; heading?: "h2" | "h3" }) {
  const Heading = heading;
  const Icon = icons[guide.slug as keyof typeof icons] ?? BookOpen;

  return (
    <Link className="panel topic-card pressable-card" href={`/guides/${guide.slug}`}>
      <div className="topic-card-top">
        <span className="topic-icon"><Icon size={24} aria-hidden="true" /></span>
        <span className="topic-count">{guide.lessonCount} checkpoints</span>
      </div>
      <span className="card-area">{catalogueAreaLabel(guide.area)}</span>
      <Heading className="topic-title">{guide.title}</Heading>
      <p>{guide.intro}</p>
      <div className="card-bottom">
        <span className="card-tags">
          {guide.tags.slice(0, 2).map((tag) => <span key={tag}>{tags[tag]}</span>)}
        </span>
        <span className="card-open" aria-hidden="true">Open guide</span>
      </div>
    </Link>
  );
}
