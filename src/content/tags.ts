export const tags = {
  accessibility: "Accessibility",
  agents: "Agents",
  ai: "AI",
  analytics: "Analytics",
  api: "APIs",
  authentication: "Authentication",
  authorization: "Authorization",
  "browser-storage": "Browser storage",
  builds: "Builds",
  client: "Client components",
  cookies: "Cookies",
  database: "Databases",
  deployment: "Deployment",
  evaluation: "Evaluation",
  funnels: "Funnels",
  indexing: "Indexing",
  integrations: "Integrations",
  llms: "LLMs",
  mcp: "MCP",
  metadata: "Metadata",
  observability: "Observability",
  performance: "Performance",
  privacy: "Privacy",
  prompts: "Prompts & context",
  react: "React",
  rendering: "Rendering",
  security: "Security",
  seo: "SEO",
  server: "Server components",
  testing: "Testing",
  typescript: "TypeScript",
  webhooks: "Webhooks",
} as const;

export type TopicTag = keyof typeof tags;

export const topicTags = Object.keys(tags) as TopicTag[];

export function isTopicTag(value: string): value is TopicTag {
  return Object.hasOwn(tags, value);
}
