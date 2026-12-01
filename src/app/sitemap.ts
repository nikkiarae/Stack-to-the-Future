import type { MetadataRoute } from "next";
import { areaSlugs } from "@/content/areas";
import { guideLessons, guides } from "@/content/guides";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/tools",
    "/guides",
    ...areaSlugs.map((area) => `/areas/${area}`),
    ...guides.flatMap((guide) => [
      `/guides/${guide.slug}`,
      ...guideLessons(guide).map((lesson) => `/guides/${guide.slug}/${lesson.slug}`),
    ]),
  ];

  return paths.flatMap((path) => {
    const url = absoluteUrl(path);
    return url ? [{ url }] : [];
  });
}
