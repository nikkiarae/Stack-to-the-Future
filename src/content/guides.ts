import { seoGuide } from "./seo";
import type { Guide } from "./types";

export const guides: Guide[] = [seoGuide];

export function guideLessons(guide: Guide) {
  return guide.sections.flatMap((section) => section.lessons);
}

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
