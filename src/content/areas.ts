export const areas = {
  frontend: {
    title: "Frontend",
    description: "Practical guides for building and checking the parts of a website people interact with.",
  },
  delivery: {
    title: "Build & delivery",
    description: "Understand how source code becomes a checked production build you can ship.",
  },
  analytics: {
    title: "Product analytics",
    description: "Track meaningful events, understand funnels, and use the data to choose what to improve.",
  },
  identity: {
    title: "Identity & access",
    description: "Learn how apps verify a user’s identity and decide what that user can do.",
  },
} as const;

export type AreaSlug = keyof typeof areas;

export const areaSlugs = Object.keys(areas) as AreaSlug[];

export function isAreaSlug(slug: string): slug is AreaSlug {
  return Object.hasOwn(areas, slug);
}
