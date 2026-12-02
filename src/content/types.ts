import type { DiagramId } from "./diagrams";
import type { AreaSlug } from "./areas";
import type { TopicTag } from "./tags";
import type { ToolId } from "./tools";

export type Resource = {
  label: string;
  url: string;
};

export type DemoId = DiagramId | "funnel" | "crawl-controls" | "search-preview" | "token-budget";

export type CodeExample = { file: string; note: string; code: string };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  tags: TopicTag[];
  what: string;
  why: string;
  implementation: string[];
  checks: string[];
  related: string[];
  tools: ToolId[];
  reading: Resource;
  demo?: DemoId;
  terminal?: { command: string; purpose: string }[];
  example?: CodeExample;
  repositoryUrl?: string;
};

export type GuideSection = {
  slug: string;
  title: string;
  lessons: Lesson[];
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  intro: string;
  tags: TopicTag[];
  area?: AreaSlug;
  diagram?: DemoId;
  relatedGuides?: string[];
  sections: GuideSection[];
  repositoryUrl?: string;
};
