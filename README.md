# ChatGPT Agency USA (`chatgptagencyusa.com`)

Production Next.js 15 website for **ChatGPT Agency USA** — a US ChatGPT SEO (GEO), ChatGPT Advertising, Custom GPTs & Enterprise OpenAI Engineering agency based in Austin, TX and New York, NY.

## Tech Stack
- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Runtime & Package Manager:** Bun
- **Styling:** Tailwind CSS v4 + shadcn/ui-compatible primitives — Scientific Field Journal on Warm Parchment (`#F0EEE6` Ivory Medium canvas, `#FAF9F5` Ivory Light 24px cards, `#F5E3C7` Manilla hero spread, `#E3DACC` Oat Warm panels, `#141413` Slate Dark ink & footer, `#D97757` Clay primary CTAs, `Source Serif 4` body + `DM Sans` UI chrome)
- **Motion & Parallax:** GSAP 3 + ScrollTrigger + `@gsap/react`, Lenis smooth scroll, Framer Motion, and a custom GSAP `quickTo` context-aware editorial cursor
- **Validation & SEO:** Zod intake API, Schema.org JSON-LD (`Organization`, `WebSite`, `Service`, `BlogPosting`, `Person`, `FAQPage`, `BreadcrumbList`, `DefinedTermSet`), dynamic `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/rss.xml`, and auto-generated OG / Twitter / icon cards

## Pages & Endpoints
- `/` — Editorial homepage with AI mosaic masthead, interactive GEO Readiness Grader, scrubbed GSAP Opening Window AI compute hall, filterable case blueprints, services index, process staircase, decimal-aligned stats ledger, field research blog preview, two-field pricing, and open FAQ table
- `/services` & `/services/[slug]` — 5 US agency practices (`chatgpt-seo-geo`, `chatgpt-advertising`, `custom-gpt-development`, `ai-workflow-automation`, `ai-visibility-audit`)
- `/blog` & `/blog/[slug]` — 8 long-form GEO & OpenAI engineering field studies with live search, category filtering, TL;DR readouts, tables, and code snippets
- `/work` & `/work/[slug]` — 4 engagement blueprints across B2B SaaS, D2C Commerce, Legal/Finance, and Healthcare
- `/industries` & `/industries/[slug]` — 4 US industry playbooks with sample buyer prompts and compliance profiles
- `/tools` — Interactive ChatGPT Search Readiness Grader (`/llms.txt` preview) & Automation/GEO ROI Calculator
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
