# Stack to the Future

A software engineering field guide with checklists, plain-English lessons, interactive examples, and developer tools. Explore Technical SEO, Frontend Security, Browser Storage, React Builds, Product Analytics, Authentication, Authorization, AI Engineering, Server and Client Components, API Integrations, Git, and Docker & Orchestration.

## Run locally

Requires Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run build` for the production build and `npm run typecheck` for TypeScript checks.

## Add a guide or lesson

Create a guide using the types in `src/content/types.ts` and register it in `src/content/guides.ts`. Each lesson has a stable slug, a simple explanation, its purpose, steps to implement and test it, related lesson slugs, tool references, and a TypeScript example with a suggested file path. Choose topic tags from `src/content/tags.ts` on both guides and lessons. Set a lesson demo or a guide-level diagram where an interaction clarifies the topic. The same catalogue drives the guide directory, checklists, and sitemap. Register tool links in `src/content/tools.ts`. Add a `repositoryUrl` to a guide or lesson when there’s a relevant example repository.

To group guides under an area, register it in `src/content/areas.ts` and set `area` on each guide.

Each lesson’s sidebar offers a visible, copyable prompt for implementing the lesson in an existing project. Checklist progress is saved in the reader’s browser. A lesson’s public URL and content are available without JavaScript.

## Social and brand assets

Use the [brand kit](public/brand/README.md) for the avatar, banner, wordmark, and link preview. The [original Frontend Security transcription](docs/frontend-security-source.md) records the supplied checklist wording.

## Launch with a domain

1. Configure the public HTTPS origin as `SITE_URL` in the production build environment. See `.env.example`. Development, unmatched Vercel environments, and builds without a public origin send `noindex`. Configure redirects from HTTP and alternate domains at the host.
2. Check the live canonical URLs, `robots.txt`, `sitemap.xml`, and the social image at `/share-card`. The production sitemap lists the homepage, tools page, and every guide and lesson.
3. Verify the domain in Google Search Console and submit the sitemap. For HTML-tag verification with a URL-prefix property, set `GOOGLE_SITE_VERIFICATION` to the tag’s content value in the production build environment.
4. Use live URL inspection and PageSpeed Insights after launch. Real-user Core Web Vitals require a public site and enough visitor data.

## Vercel tracking

Enable [Web Analytics](https://vercel.com/docs/analytics/quickstart) and [Speed Insights](https://vercel.com/docs/speed-insights/quickstart) in the Vercel project, then deploy to production. The app loads both SDKs when the Vercel deployment environment is production. Guide search terms and other URL query strings and fragments are removed from the URLs sent by both SDKs.

## References

- [Next.js metadata and social images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [HeroUI v3 quick start](https://heroui.com/en/docs/react/getting-started/quick-start)
- [Google’s SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
