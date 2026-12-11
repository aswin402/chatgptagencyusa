# ChatGPT Ads Agency USA (`chatgptadsagencyusa.com`)

Production Next.js 15 website for **ChatGPT Ads Agency USA** — an independent US ChatGPT Advertising, Context Hint media buying, Shopping Product Feed, Conversions API (CAPI) attribution, and Organic GEO agency based in Austin, TX and New York, NY.

## Tech Stack
- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Runtime & Package Manager:** Bun
- **Styling:** Tailwind CSS v4 + shadcn/ui-compatible primitives — Scientific Field Journal on Warm Parchment (`#F0EEE6` Ivory Medium canvas, `#FAF9F5` Ivory Light 24px cards, `#F5E3C7` Manilla hero spread, `#E3DACC` Oat Warm panels, `#141413` Slate Dark ink & footer, `#D97757` Clay primary CTAs, self-hosted `Source Serif 4` body + `DM Sans` UI chrome via `next/font/local`)
- **Motion & Parallax:** GSAP 3 + ScrollTrigger + `@gsap/react`, Lenis smooth scroll, Framer Motion, and a custom GSAP `quickTo` context-aware editorial cursor
- **Validation & SEO:** Zod intake API, Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `BlogPosting`, `Person`, `FAQPage`, `BreadcrumbList`, `DefinedTermSet`), dynamic `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/rss.xml`, and auto-generated OG / Twitter / icon cards

## Pages & Endpoints
- `/` — Editorial homepage with asymmetric hero, Manilla field-study card, capability ribbon, Context Hints vs. legacy search breakdown, interactive ChatGPT Ads Readiness Grader, GSAP Opening Window observatory reveal, filterable case blueprints, five ChatGPT Ads practices, four-step execution grid, decimal-aligned benchmarks ledger, 2026 field research blog preview, two-card flat retainer pricing, and open FAQ rows
- `/services` & `/services/[slug]` — 5 US ChatGPT Ads practices (`chatgpt-ads-management`, `chatgpt-shopping-product-feeds`, `chatgpt-ads-tracking-attribution`, `conversational-landing-pages`, `chatgpt-ads-geo-audit`)
- `/blog` & `/blog/[slug]` — 8 long-form 2026 OpenAI Ads Manager, Context Hints, Shopping Feeds, CAPI attribution, and Paid + GEO guides
- `/work` & `/work/[slug]` — 4 US engagement blueprints across D2C Shopping Feeds, B2B SaaS Context Hints, Seasonal Retail Scaling, and FinTech Paid + Organic GEO
- `/industries` & `/industries/[slug]` — 4 US industry playbooks with real commercial buyer prompts and OpenAI Ads policy profiles
- `/tools` — Interactive ChatGPT Ads Readiness Grader (Context Hint & Sponsored Unit spec preview) & ChatGPT Ads ROAS/CAC Modeler
- `/pricing`, `/glossary`, `/about`, `/contact`, `/privacy`, `/terms`
- `/api/contact`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/opengraph-image`, `/manifest.webmanifest`

## Local Development

```bash
bun install
bun dev
```

Build and run production server:

```bash
bun run build
bun run start
```
