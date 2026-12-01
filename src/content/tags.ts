export const tags = {
  accessibility: "Accessibility",
  analytics: "Analytics",
  api: "APIs",
  authentication: "Authentication",
  authorization: "Authorization",
  "browser-storage": "Browser storage",
  builds: "Builds",
  cookies: "Cookies",
  database: "Databases",
  deployment: "Deployment",
  funnels: "Funnels",
  indexing: "Indexing",
  metadata: "Metadata",
  performance: "Performance",
  privacy: "Privacy",
  react: "React",
  security: "Security",
  seo: "SEO",
  testing: "Testing",
  typescript: "TypeScript",
} as const;

export type TopicTag = keyof typeof tags;

export const topicTags = Object.keys(tags) as TopicTag[];

export function isTopicTag(value: string): value is TopicTag {
  return Object.hasOwn(tags, value);
}
