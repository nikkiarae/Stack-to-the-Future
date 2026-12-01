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
} as const;

export type ToolId = keyof typeof tools;

export const toolCategories = ["Search & markup", "Browser & performance", "HTTP & APIs"] as const;
