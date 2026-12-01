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
  demo?: "search-preview" | "crawl-controls";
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
  sections: GuideSection[];
  repositoryUrl?: string;
};
