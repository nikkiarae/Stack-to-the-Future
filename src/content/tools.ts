export const tools = {
  "search-console": {
    name: "Google Search Console",
    category: "Search & markup",
    description: "See which URLs Google has indexed, inspect a specific page, and submit a sitemap.",
    url: "https://search.google.com/search-console/about",
  },
  "rich-results": {
    name: "Rich Results Test",
    category: "Search & markup",
    description: "Check whether the structured data on a page is eligible for supported Google search features.",
    url: "https://search.google.com/test/rich-results",
  },
  "schema-validator": {
    name: "Schema Markup Validator",
    category: "Search & markup",
    description: "Validate Schema.org markup, including types Google’s Rich Results Test may not cover.",
    url: "https://validator.schema.org/",
  },
  "chrome-devtools": {
    name: "Chrome DevTools",
    category: "Browser & performance",
    description: "Inspect a page’s HTML, simulate screen sizes, and see what the browser downloads.",
    url: "https://developer.chrome.com/docs/devtools",
  },
  pagespeed: {
    name: "PageSpeed Insights",
    category: "Browser & performance",
    description: "Run a performance audit and see real visitor metrics when enough data is available.",
    url: "https://pagespeed.web.dev/",
  },
  lighthouse: {
    name: "Lighthouse",
    category: "Browser & performance",
    description: "Run reproducible lab checks for performance, accessibility, and basic SEO.",
    url: "https://developer.chrome.com/docs/lighthouse/overview",
  },
  "link-checker": {
    name: "W3C Link Checker",
    category: "HTTP & APIs",
    description: "Follow links on a public page and report broken URLs or missing anchors.",
    url: "https://validator.w3.org/checklink",
  },
  curl: {
    name: "curl",
    category: "HTTP & APIs",
    description: "Use the terminal to inspect HTTP responses, status codes, and redirects.",
    url: "https://curl.se/docs/manpage.html",
  },
  postman: {
    name: "Postman",
    category: "HTTP & APIs",
    description: "Send requests and inspect status codes, headers, and response bodies in a visual workspace.",
    url: "https://learning.postman.com/docs/getting-started/first-steps/sending-the-first-request",
  },
  "http-observatory": {
    name: "MDN HTTP Observatory",
    category: "Security",
    description: "Review security headers and browser-facing settings on a public website you own.",
    url: "https://developer.mozilla.org/en-US/observatory",
  },
  "supabase-local": {
    name: "Supabase local development",
    category: "Security",
    description: "Develop and test database policies with isolated users and data.",
    url: "https://supabase.com/docs/guides/local-development",
  },
  "github-secret-scanning": {
    name: "GitHub Secret Scanning",
    category: "Security",
    description: "Review alerts for credentials accidentally committed to repositories you maintain.",
    url: "https://docs.github.com/en/code-security/secret-scanning",
  },
  "claude-security-review": {
    name: "Claude Code Security Review",
    category: "Security",
    description: "Anthropic’s optional GitHub Action for surfacing security findings in your pull requests.",
    url: "https://github.com/anthropics/claude-code-security-review",
  },
  dependabot: {
    name: "Dependabot",
    category: "Security",
    description: "Track dependency advisories and review automated update pull requests.",
    url: "https://docs.github.com/en/code-security/dependabot",
  },
  "npm-audit": {
    name: "npm audit",
    category: "Security",
    description: "Check installed dependencies against advisories from your npm registry.",
    url: "https://docs.npmjs.com/cli/commands/npm-audit",
  },
  "stripe-cli": {
    name: "Stripe CLI",
    category: "HTTP & APIs",
    description: "Send test webhook events to your local integration and inspect deliveries.",
    url: "https://docs.stripe.com/stripe-cli",
  },
  vite: {
    name: "Vite",
    category: "Build & analytics",
    description: "Develop and bundle a production React application.",
    url: "https://vite.dev/guide/",
  },
  typescript: {
    name: "TypeScript",
    category: "Build & analytics",
    description: "Check the shapes and contracts your application code uses.",
    url: "https://www.typescriptlang.org/docs/",
  },
  posthog: {
    name: "PostHog",
    category: "Build & analytics",
    description: "Inspect product events, build funnels, and compare groups of users.",
    url: "https://posthog.com/docs/product-analytics",
  },
  "mcp-inspector": {
    name: "MCP Inspector",
    category: "AI & integrations",
    description: "List MCP capabilities and try controlled requests against a server you operate.",
    url: "https://modelcontextprotocol.io/docs/tools/inspector",
  },
  "openai-tokenizer": {
    name: "OpenAI Tokenizer",
    category: "AI & integrations",
    description: "See how supported models split a sample of text into tokens.",
    url: "https://platform.openai.com/tokenizer",
  },
  openapi: {
    name: "OpenAPI Specification",
    category: "AI & integrations",
    description: "Read the structure of machine-readable HTTP API contracts.",
    url: "https://spec.openapis.org/oas/latest.html",
  },
  git: {
    name: "Git",
    category: "Source control & containers",
    description: "Inspect repository history, record changes, and collaborate on branches.",
    url: "https://git-scm.com/docs",
  },
  "github-docs": {
    name: "GitHub pull requests",
    category: "Source control & containers",
    description: "Open, review, and track proposed changes in a shared repository.",
    url: "https://docs.github.com/en/pull-requests",
  },
  docker: {
    name: "Docker",
    category: "Source control & containers",
    description: "Build, inspect, and run portable container images.",
    url: "https://docs.docker.com/get-started/",
  },
  "docker-compose": {
    name: "Docker Compose",
    category: "Source control & containers",
    description: "Define and run a local stack of services.",
    url: "https://docs.docker.com/compose/",
  },
  kind: {
    name: "kind",
    category: "Source control & containers",
    description: "Create a local Kubernetes practice cluster using Docker containers as nodes.",
    url: "https://kind.sigs.k8s.io/docs/user/quick-start/",
  },
  kubectl: {
    name: "kubectl",
    category: "Source control & containers",
    description: "Inspect workloads, services, and rollouts in a Kubernetes cluster.",
    url: "https://kubernetes.io/docs/reference/kubectl/",
  },
} as const;

export type ToolId = keyof typeof tools;

export const toolCategories = ["Search & markup", "Browser & performance", "HTTP & APIs", "Security", "Build & analytics", "AI & integrations", "Source control & containers"] as const;
