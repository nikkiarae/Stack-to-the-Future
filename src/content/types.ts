import type { AreaSlug } from "./areas";
import type { ToolId } from "./tools";

export type Resource = {
  label: string;
  url: string;
};

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  what: string;
  why: string;
  implementation: string[];
  checks: string[];
  related: string[];
  tools: ToolId[];
  reading: Resource;
  demo?: "search-preview" | "crawl-controls" | "access-flow";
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
  area?: AreaSlug;
  diagram?: "search-flow" | "access-flow";
  sections: GuideSection[];
  repositoryUrl?: string;
};
