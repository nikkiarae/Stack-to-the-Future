import { areas } from "./areas";
import { frontendSecurityGuide } from "./frontend-security";
import { seoGuide } from "./seo";
import type { Guide } from "./types";

export const guides: Guide[] = [seoGuide, frontendSecurityGuide];

export function guideLessons(guide: Guide) {
  return guide.sections.flatMap((section) => section.lessons);
}

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function guideBreadcrumbs(guide: Guide) {
  const guideCrumb = { label: guide.shortTitle, path: `/guides/${guide.slug}` };

  if (!guide.area) return [guideCrumb];

  return [
    { label: areas[guide.area].title, path: `/areas/${guide.area}` },
    guideCrumb,
  ];
}
