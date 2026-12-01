import type { MetadataRoute } from "next";
import { guideLessons, guides } from "@/content/guides";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/tools",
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
