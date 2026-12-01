export const areas = {
  frontend: {
    title: "Frontend",
    description: "Practical guides for building and checking the parts of a website people interact with.",
  },
} as const;

export type AreaSlug = keyof typeof areas;

export const areaSlugs = Object.keys(areas) as AreaSlug[];

export function isAreaSlug(slug: string): slug is AreaSlug {
  return Object.hasOwn(areas, slug);
}
