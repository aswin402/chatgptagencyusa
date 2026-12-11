import type { MediaAssetKey } from "./media";

export type BlogCategory =
  | "ChatGPT SEO & GEO"
  | "ChatGPT Ads"
  | "OpenAI Engineering"
  | "Agency Strategy";

export interface BlogTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
  codeBlock?: {
    language: string;
    filename?: string;
    code: string;
  };
  table?: BlogTable;
}

export interface BlogPost {
  slug: string;
  title: string;
  shortTitle: string;
  category: BlogCategory;
  excerpt: string;
  tldr: string[];
  authorId: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  featured: boolean;
  coverImage: MediaAssetKey;
  keywords: string[];
  sections: BlogSection[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedServiceSlug: string;
}

export const blogCategories: BlogCategory[] = [
  "ChatGPT SEO & GEO",
  "ChatGPT Ads",
  "OpenAI Engineering",
  "Agency Strategy",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-chatgpt-search-chooses-which-brands-to-cite",
    title: "How ChatGPT Search decides which brands to recommend",
    shortTitle: "How ChatGPT chooses brands",
    category: "ChatGPT SEO & GEO",
    excerpt:
      "A practical breakdown of retrieval fan-out, third-party consensus, and page structure signals behind commercial ChatGPT Search citations.",
    tldr: [
      "ChatGPT Search rarely answers commercial prompts from parametric memory alone; it runs multiple background sub-queries and synthesizes the top retrieved sources.",
      "Independent third-party corroboration (review directories, trade press, documentation hubs) outweighs self-written sales claims by roughly three to one.",
      "Pages with server-rendered HTML, plain pricing/spec tables, and verifiable entity schema get cited far more consistently than JavaScript-heavy marketing sites.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-09",
    readingTimeMinutes: 8,
    featured: true,
    coverImage: "blogDesk",
    keywords: [
      "how ChatGPT Search ranks brands",
      "ChatGPT citation factors",
      "ChatGPT SEO USA",
      "GEO field study 2026",
    ],
    sections: [
      {
        id: "why-google-rank-no-longer-predicts-citations",
        heading: "Why Google page one no longer predicts ChatGPT citations",
        paragraphs: [
          "Every month we audit US software and commerce companies that hold positions one through five on Google for high-intent terms yet appear in fewer than one in ten ChatGPT recommendations. The mismatch feels mysterious until you watch what ChatGPT Search actually retrieves.",
          "Traditional search scores a single URL against a short keyword string. ChatGPT takes a buyer's multi-sentence prompt (complete with team size, budget ceiling, and integration constraints) breaks it into hidden sub-queries, pulls passages from ten to twenty pages, and summarizes the brands that show up repeatedly with matching facts.",
          "If your site hides pricing behind a sales call, renders feature comparison matrices via client-side React tabs, or barely appears outside your own blog, the retrieval layer skips right past you.",
        ],
      },
      {
        id: "four-signals-that-move-share-of-model",
        heading: "The four signals that actually move brand share-of-voice",
        paragraphs: [
          "Across our client audits in B2B SaaS, D2C commerce, and US professional services, four concrete factors account for almost all measurable movement in ChatGPT Search citations.",
        ],
        table: {
          caption: "Primary ChatGPT Search citation factors observed in US commercial audits",
          headers: ["Signal Layer", "What Retrieval Checks", "Typical Failure Mode"],
          rows: [
            [
              "Crawl & Render Hygiene",
              "Clean 200 HTML response to OAI-SearchBot without JS hydration walls",
              "Cloudflare bot fight mode or client-only pricing tables returning empty divs",
            ],
            [
              "Extractable Answer Density",
              "Direct definitions, exact numbers, comparison tables, and clear dates",
              "Vague hero slogans with 900 words of filler before stating what the product does",
            ],
            [
              "Entity & Schema Precision",
              "Consistent Organization, Product, Person, and FAQPage JSON-LD @graph",
              "Mismatched company names, outdated prices, or missing author credentials",
            ],
            [
              "Third-Party Consensus",
              "Corroborating mentions across G2, trade press, GitHub, Reddit, and docs",
              "Only self-published claims with zero independent citations elsewhere on the web",
            ],
          ],
        },
      },
      {
        id: "how-to-run-a-real-baseline-test",
        heading: "How to run a baseline test this week without buying software",
        paragraphs: [
          "Skip vanity single-prompt checks. Asking ChatGPT once for 'best CRM' proves nothing because sampling variance and personal chat memory skew the reply.",
          "Instead, write twenty realistic prompts pulled straight from your last ten sales calls. Include constraints, budget, industry, US state, compliance standard, or required integration. Run each prompt three times in fresh logged-out or clean evaluation runs, record every cited domain, and log the exact third-party URLs the model opens.",
          "Those cited third-party URLs are your real roadmap. Almost every time, you will spot two or three authoritative comparison guides, review directories, or technical docs where competitors have clean entries and your company is missing or outdated.",
        ],
        callout:
          "Practical rule: if a human buyer cannot verify your pricing, core integrations, and US compliance posture in under 30 seconds on your page, OAI-SearchBot cannot extract it either.",
      },
    ],
    faqs: [
      {
        question: "How long does it take for technical changes to appear in ChatGPT Search?",
        answer:
          "Once OAI-SearchBot can cleanly crawl and index updated server-rendered HTML, live ChatGPT Search citations often reflect new facts within two to four weeks. Shifting third-party consensus across external publications typically compounds over 60 to 90 days.",
      },
      {
        question: "Do backlinks still matter for ChatGPT citations?",
        answer:
          "Domain authority still helps pages enter the retrieval candidate pool, but unlinked contextual brand mentions and accurate structured attributes on trusted third-party sites carry much heavier weight in generative synthesis than raw link counts.",
      },
    ],
    relatedServiceSlug: "chatgpt-seo-geo",
  },
  {
    slug: "geo-vs-traditional-seo-playbook-us-brands",
    title: "GEO vs. traditional SEO: where US marketing budgets actually move pipeline",
    shortTitle: "GEO vs. traditional SEO",
    category: "ChatGPT SEO & GEO",
    excerpt:
      "Stop treating Generative Engine Optimization as a buzzword replacement for SEO. Here is where the two disciplines overlap, where they diverge, and how to split budget.",
    tldr: [
      "GEO does not kill technical SEO, fast server rendering, clean URLs, and earned domain authority remain table stakes for both.",
      "The split happens in content structure, research inputs (conversational prompt fan-outs vs. keyword volumes), and KPIs (citation share vs. ten-blue-link rank).",
      "Most mid-market US teams see the highest return keeping 60% of organic effort on bottom-funnel technical SEO and shifting 40% to GEO comparison architecture and third-party consensus.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-11-11",
    updatedAt: "2026-12-06",
    readingTimeMinutes: 7,
    featured: true,
    coverImage: "workSaasTower",
    keywords: [
      "GEO vs SEO",
      "Generative Engine Optimization playbook",
      "B2B AI search strategy USA",
    ],
    sections: [
      {
        id: "the-false-choice",
        heading: "Why pitting GEO against SEO wastes a quarter",
        paragraphs: [
          "Two bad takes dominate US marketing Slack channels right now. The first insists SEO is dead and tells CMOs to rip up organic infrastructure. The second insists GEO is just rebranded SEO and changes nothing about how pages are written or measured.",
          "Both camps cost teams pipeline. ChatGPT Search, Perplexity, and Google AI Overviews rely heavily on live web indexes built on clean technical HTML, meaning broken canonicals, slow JavaScript bundles, and weak authority hurt you everywhere. Yet legacy SEO agencies still publish 2,500-word top-of-funnel glossary fluff engineered to trap ad clicks, which answer engines summarize in two sentences and never link.",
        ],
      },
      {
        id: "side-by-side-operating-differences",
        heading: "Where GEO and traditional SEO operate differently",
        paragraphs: [
          "Look at the operational work on a Tuesday morning rather than conference slide slogans. The differences are concrete and testable.",
        ],
        table: {
          caption: "Operational differences between legacy SEO retainers and modern GEO programs",
          headers: ["Dimension", "Traditional SEO", "ChatGPT SEO / GEO"],
          rows: [
            ["Research unit", "Monthly keyword search volume", "Multi-turn buyer prompts & synthetic fan-out sub-queries"],
            ["Primary metric", "SERP rank & raw organic sessions", "Share-of-model citation rate & AI-referred qualified pipeline"],
            ["Content priority", "High-volume informational blog posts", "Bottom-funnel specs, honest comparison tables, original data"],
            ["Off-page work", "Link-building guest posts", "Consensus mentions across reviews, trade press, and developer docs"],
            ["Technical gate", "Googlebot crawl budget", "OAI-SearchBot, PerplexityBot, JSON-LD @graph, and llms.txt"],
          ],
        },
      },
      {
        id: "how-to-split-your-next-two-quarters",
        heading: "A clean 60/40 budget split for US B2B teams",
        paragraphs: [
          "Start by pruning top-of-funnel blog production that answers basic dictionary questions no buyer clicks anymore. Redirect that writer and engineering time into three assets that win both Google commercial queries and ChatGPT recommendations:",
        ],
        bullets: [
          "Transparent pricing, limits, and integration matrices rendered directly in server HTML.",
          "Honest category comparison pages stating clearly who your product fits, and who should pick an alternative.",
          "Original quarterly field benchmarks with named methodology and downloadable data tables that journalists and LLMs cite.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should we hire a separate GEO agency alongside our SEO agency?",
        answer:
          "Only if your current SEO partner refuses to ship server-rendered technical specs, audit AI bot logs, or measure prompt citation share. Running two disconnected agencies touching the same domain usually creates conflicting schema and duplicated content.",
      },
      {
        question: "How do we attribute revenue coming from ChatGPT?",
        answer:
          "Combine referrer tracking (chatgpt.com, perplexity.ai), clean UTM links on cited documentation and tools, and a mandatory 'How did you hear about us?' open text field on demo forms. Many buyers read ChatGPT on mobile and type your domain directly on desktop an hour later.",
      },
    ],
    relatedServiceSlug: "chatgpt-seo-geo",
  },
  {
    slug: "llms-txt-and-gptbot-technical-guide",
    title: "The technical guide to llms.txt, GPTBot, and OAI-SearchBot access",
    shortTitle: "llms.txt & OpenAI crawlers",
    category: "OpenAI Engineering",
    excerpt:
      "How to let ChatGPT Search cite your product pages while giving legal exact control over training crawlers, with copy-paste robots.txt and Next.js llms.txt patterns.",
    tldr: [
      "OpenAI uses three distinct crawlers: OAI-SearchBot (live ChatGPT Search citations), ChatGPT-User (user-triggered live browsing), and GPTBot (model training).",
      "Blocking all three because of a blanket 'block AI' security ticket erases your brand from ChatGPT Search answers overnight.",
      "Pairing selective robots.txt rules with a dynamic Next.js /llms.txt route gives answer engines and coding agents an exact, noise-free canonical map of your site.",
    ],
    authorId: "marcus-delgado",
    publishedAt: "2026-11-04",
    updatedAt: "2026-12-10",
    readingTimeMinutes: 9,
    featured: true,
    coverImage: "heroFacade",
    keywords: [
      "llms.txt Next.js guide",
      "OAI-SearchBot vs GPTBot",
      "robots.txt for ChatGPT Search",
    ],
    sections: [
      {
        id: "three-openai-user-agents-you-must-separate",
        heading: "Three OpenAI user agents your engineering team must separate",
        paragraphs: [
          "Half of the emergency visibility drops we diagnose trace back to a single five-line pull request: someone flipped a CDN 'Block AI Scrapers' switch or added a broad User-agent rule without realizing OpenAI separates search indexing from model training.",
          "Verify how your edge firewall (Cloudflare, Fastly, AWS WAF) and robots.txt treat each bot individually before touching copy or PR.",
        ],
        table: {
          caption: "OpenAI and major AI search crawler roles and recommended postures",
          headers: ["User-Agent", "Function", "Recommended Commercial Posture"],
          rows: [
            ["OAI-SearchBot", "Indexes pages for ChatGPT Search citations & links", "Allow on all public marketing, pricing, docs, and blog routes"],
            ["ChatGPT-User", "Live page fetch when a user explicitly asks ChatGPT to check your URL", "Allow (critical for live pricing and doc checks)"],
            ["GPTBot", "Collects public web text for foundation model training", "Allow or Disallow per legal policy, independent of Search"],
            ["PerplexityBot", "Indexes content for Perplexity answer citations", "Allow on public commercial and editorial pages"],
            ["Claude-Web / ClaudeBot", "Anthropic web retrieval and search indexing", "Allow on public commercial and documentation pages"],
          ],
        },
      },
      {
        id: "clean-robots-txt-pattern",
        heading: "A legal-safe robots.txt configuration",
        paragraphs: [
          "If your general counsel wants to opt out of foundation model training while keeping full visibility inside ChatGPT Search, Perplexity, and Google, ship this exact split in Next.js via src/app/robots.ts:",
        ],
        codeBlock: {
          language: "text",
          filename: "robots.txt (Search Allowed, Training Opt-Out Example)",
          code: `User-agent: OAI-SearchBot
Allow: /
Disallow: /api/
Disallow: /admin/

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: https://yourdomain.com/sitemap.xml`,
        },
      },
      {
        id: "dynamic-llms-txt-in-nextjs",
        heading: "Serving a zero-maintenance /llms.txt from your content registry",
        paragraphs: [
          "Never maintain a hand-edited static llms.txt file that goes stale the week after launch. In Next.js App Router, generate /llms.txt dynamically from the same typed service, case study, and blog collections that power your site routes and sitemap.",
          "Keep it concise: one clear H1 brand summary, direct canonical URLs with one-sentence plain-English descriptions, office/jurisdiction facts, and direct contact routes. You can inspect our live implementation on this site at /llms.txt.",
        ],
        codeBlock: {
          language: "markdown",
          filename: "Example /llms.txt structure",
          code: `# Your Company Name
> Plain two-sentence description of what you sell, who you serve, and where you operate.

## Core Services
- [Service Name](https://yourdomain.com/services/slug): Exact scope, starting price, and timeline.

## Pricing & Security
- [Pricing](https://yourdomain.com/pricing): Transparent plan tiers and billing policy.
- [Security](https://yourdomain.com/security): SOC 2 Type II and data retention details.

## Research & Guides
- [Field Study](https://yourdomain.com/blog/slug): Key empirical findings with last-updated dates.`,
        },
      },
    ],
    faqs: [
      {
        question: "Does adding /llms.txt immediately boost ChatGPT rankings?",
        answer:
          "No. Treat llms.txt as clean infrastructure, like an XML sitemap. It makes your canonical URLs and core facts unambiguous for AI retrieval tools and developer agents, while actual citation lift still requires strong page content, SSR speed, and third-party consensus.",
      },
      {
        question: "How do I check if Cloudflare is quietly blocking OAI-SearchBot?",
        answer:
          "Inspect Cloudflare Security Events filtered by verified bot category and User-Agent containing 'OAI-SearchBot'. Even when robots.txt says Allow, strict Bot Fight Mode or managed WAF rules frequently return HTTP 403 challenges to AI crawlers.",
      },
    ],
    relatedServiceSlug: "ai-visibility-audit",
  },
  {
    slug: "chatgpt-advertising-early-economics-and-creative",
    title: "ChatGPT advertising: why imported Google Ads copy fails inside conversations",
    shortTitle: "ChatGPT Ads creative math",
    category: "ChatGPT Ads",
    excerpt:
      "Early lessons from reallocating 15–20% of US performance budgets into conversational AI ad placements without burning CAC on curiosity clicks.",
    tldr: [
      "Users inside ChatGPT have already articulated three to five buying constraints before an ad ever renders, short keyword-stuffed headlines feel jarring and get ignored.",
      "Conversational creative that states exact specs, pricing floor, and integration fit outperforms slogan-led ads on qualified conversion rate.",
      "Always pair ChatGPT ad tests with matched-market holdouts and dedicated sub-second landing pages that continue the exact thread topic.",
    ],
    authorId: "hannah-lindstrom",
    publishedAt: "2026-10-28",
    updatedAt: "2026-12-04",
    readingTimeMinutes: 7,
    featured: false,
    coverImage: "workCommerceStill",
    keywords: [
      "ChatGPT ads strategy",
      "OpenAI advertising agency USA",
      "conversational ad creative",
    ],
    sections: [
      {
        id: "the-intent-shift-from-search-box-to-thread",
        heading: "Why a chat thread is not a search results page",
        paragraphs: [
          "On Google Search, a prospect types three words ('enterprise expense software') and scans four identical blue headlines hoping one looks legitimate. Inside ChatGPT, that same buyer has spent four turns explaining they have 140 US employees, NetSuite ERP, and corporate card receipt friction.",
          "When agencies copy-paste 'Best Expense Software: Try Free Today!' into a conversational placement, the copy looks deaf to the room. Worse, dropping that click onto a generic homepage forces the buyer to hunt all over again for whether NetSuite is actually supported.",
        ],
      },
      {
        id: "creative-anatomy-that-converts",
        heading: "Three creative rules for conversational placements",
        paragraphs: [
          "Every winning ChatGPT Ads cluster we run follows three plain rules that hold across both B2B software and higher-AOV US consumer goods:",
        ],
        bullets: [
          "Lead with the qualifying constraint: state exact compatibility, price floor, warranty, or shipping guarantee in the first ten words.",
          "Write like an engineer answering a peer, not a billboard. Drop exclamation points and hollow superlatives.",
          "Route each prompt cluster to a focused landing page that repeats the specific comparison and shows proof above the fold.",
        ],
      },
      {
        id: "safe-budget-migration",
        heading: "How to carve out a safe 15% test allocation",
        paragraphs: [
          "Never pause working Google Brand or profitable retargeting to fund an emerging AI channel. Pull 15% to 20% strictly from your highest-CAC non-brand prospecting campaigns (usually broad-match search or fatigued Meta lookalikes) and run a disciplined 45-day test with weekly CRM pipeline reconciliation.",
        ],
      },
    ],
    faqs: [
      {
        question: "What landing page speed target matters most for ChatGPT Ads?",
        answer:
          "Aim for Largest Contentful Paint under 1.2 seconds on mobile. Conversational buyers clicking out of a fast chat stream bounce sharply when a bloated landing page takes four seconds to paint.",
      },
    ],
    relatedServiceSlug: "chatgpt-advertising",
  },
  {
    slug: "rag-vs-fine-tuning-enterprise-openai-guide",
    title: "RAG vs. fine-tuning for enterprise OpenAI deployments: cost and accuracy math",
    shortTitle: "RAG vs. fine-tuning math",
    category: "OpenAI Engineering",
    excerpt:
      "An honest architectural decision framework for US CTOs choosing between hybrid retrieval, prompt engineering, and custom fine-tuning on OpenAI models.",
    tldr: [
      "If your data changes weekly (pricing, policies, legal precedents, customer tickets) use hybrid RAG. Fine-tuning bakes stale facts into weights and cannot cite exact source pages.",
      "Fine-tuning earns its keep only when you need a strict house writing style, narrow high-volume classification, or lower per-token prompt latency at scale.",
      "Budget 30% of your pilot engineering hours for chunking quality and automated evaluation harnesses, that is where 80% of production accuracy comes from.",
    ],
    authorId: "david-okonkwo",
    publishedAt: "2026-10-19",
    updatedAt: "2026-12-01",
    readingTimeMinutes: 9,
    featured: false,
    coverImage: "workEnterpriseBoardroom",
    keywords: [
      "RAG vs fine-tuning OpenAI",
      "enterprise RAG architecture USA",
      "hybrid search pgvector BM25",
    ],
    sections: [
      {
        id: "why-teams-reach-for-fine-tuning-too-early",
        heading: "Why executive teams ask for fine-tuning when they need retrieval",
        paragraphs: [
          "Almost every week a CTO or VP of Operations asks us to 'fine-tune ChatGPT on our SharePoint.' It sounds intuitive: feed ten years of company documents into a private model so it knows the business cold.",
          "In practice, fine-tuning teaches behavior and format far better than it stores verifiable facts. A fine-tuned model cannot revoke an employee's access to a confidential HR memo, cannot forget yesterday's revoked pricing tier without retraining, and cannot link back to page 14 of a signed contract.",
        ],
      },
      {
        id: "decision-matrix",
        heading: "Architecture decision matrix",
        paragraphs: [
          "Use this plain checklist before committing engineering sprint budget.",
        ],
        table: {
          caption: "Hybrid RAG vs. Fine-Tuning across enterprise engineering requirements",
          headers: ["Requirement", "Hybrid RAG (Vector + BM25)", "Supervised Fine-Tuning"],
          rows: [
            ["Data freshness", "Instant updates on document save", "Requires dataset rebuild & retrain cycle"],
            ["Source citations", "Exact file, section, and page links", "Unreliable without external retrieval"],
            ["RBAC / Ethical walls", "Enforced cleanly at query filter layer", "Cannot isolate per-user permissions in weights"],
            ["Typical pilot build cost", "$18,000 – $38,000 (3–5 weeks)", "$35,000 – $90,000+ including dataset curation"],
            ["Best-fit use case", "Knowledge Q&A, legal/finance search, support", "Strict JSON extraction, narrow classification, voice"],
          ],
        },
      },
      {
        id: "why-hybrid-beats-naive-vector",
        heading: "Why pure vector embeddings fail on real company data",
        paragraphs: [
          "Naive RAG tutorials split PDFs every 500 tokens and run cosine similarity search. On real corporate data, that breaks immediately: tables lose column headers, and vector embeddings struggle to distinguish part number 'XR-4402' from 'XR-4409' or Section 12(b) from Section 12(d).",
          "Production systems parse document layout trees first, preserve table markdown intact, run parallel lexical BM25 plus dense vector queries via Reciprocal Rank Fusion, apply a fast reranker, and test every pipeline change against 100 expert-graded domain questions.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can we combine RAG and fine-tuning together?",
        answer:
          "Yes, at scale. Once a hybrid RAG pipeline proves business ROI and accumulates thousands of verified domain examples, fine-tuning a smaller fast model strictly on synthesis formatting can trim latency and token spend by 40–60%.",
      },
    ],
    relatedServiceSlug: "custom-gpt-development",
  },
  {
    slug: "prompt-fan-out-research-framework",
    title: "Prompt fan-out research: mapping the hidden sub-queries behind AI answers",
    shortTitle: "Prompt fan-out framework",
    category: "ChatGPT SEO & GEO",
    excerpt:
      "How to reverse-engineer the branching retrieval queries ChatGPT generates from a single buyer question, and turn them into pages that win citations.",
    tldr: [
      "One conversational prompt routinely spawns four to eight hidden search queries covering pricing, security, alternatives, and real user complaints.",
      "Mapping those fan-out branches exposes high-intent content gaps your keyword tools report as 'zero search volume.'",
      "Covering every branch on one canonical hub (or tightly linked specification pages) raises your odds of appearing in the synthesized shortlist.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-10-09",
    updatedAt: "2026-11-29",
    readingTimeMinutes: 6,
    featured: false,
    coverImage: "heroStudioTable",
    keywords: [
      "prompt fan-out research",
      "AI search query mapping",
      "GEO content architecture",
    ],
    sections: [
      {
        id: "what-happens-inside-a-fan-out",
        heading: "What actually happens after a buyer hits Enter",
        paragraphs: [
          "Suppose a VP of Finance types: 'What US payroll providers handle multi-state contractor compliance, integrate cleanly with QuickBooks Online, and don't lock us into annual contracts?'",
          "Behind the curtain, the answer engine decomposes that single sentence into separate retrieval branches: multi-state contractor payroll providers, QuickBooks Online payroll sync reliability, month-to-month US payroll pricing, and Reddit or G2 complaints about hidden off-boarding fees.",
          "Your homepage might say 'Modern Payroll Built for Growth', which answers zero of those four retrieval branches.",
        ],
      },
      {
        id: "four-step-fan-out-workflow",
        heading: "How our team builds a commercial fan-out sheet",
        paragraphs: [
          "We pull raw language directly from Gong recordings, support tickets, and RFP spreadsheets rather than guessing prompts in isolation:",
        ],
        bullets: [
          "Group real buyer questions into five commercial stages: category discovery, integration fit, pricing/contract terms, security/compliance, and competitor switching.",
          "Extract every explicit constraint (state, ERP, team headcount, budget band) and turn each constraint into a testable sub-query.",
          "Audit whether your live site contains a crisp, server-rendered answer paragraph or table for each sub-query.",
          "Publish focused specification and comparison pages targeting the missing branches and re-run the prompt cohort at day 30 and day 60.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many prompts belong in a B2B fan-out tracking set?",
        answer:
          "Start with 100 to 150 high-intent commercial prompts across core buyer personas. Tracking 2,000 generic informational prompts creates noise and hides whether you are actually winning bottom-funnel vendor shortlists.",
      },
    ],
    relatedServiceSlug: "chatgpt-seo-geo",
  },
  {
    slug: "how-to-evaluate-chatgpt-agency-usa",
    title: "How to vet a ChatGPT agency in the US without buying recycled SEO",
    shortTitle: "Vetting a ChatGPT agency",
    category: "Agency Strategy",
    excerpt:
      "Seven blunt technical questions to ask on a discovery call, and the exact red flags that separate real OpenAI engineering partners from rebranded link farms.",
    tldr: [
      "Walk away immediately from any firm guaranteeing a permanent '#1 rank in ChatGPT' or refusing to show server-side engineering skills.",
      "Verify who actually touches your code and content: ask to meet the assigned US architect before signing.",
      "Demand direct billing on your own OpenAI API and ad accounts, plus full GitHub ownership of any custom GPT or schema work.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-09-25",
    updatedAt: "2026-11-22",
    readingTimeMinutes: 7,
    featured: false,
    coverImage: "heroStrategyRoom",
    keywords: [
      "hire ChatGPT agency USA",
      "best GEO agency checklist",
      "OpenAI consulting red flags",
    ],
    sections: [
      {
        id: "the-rebranding-wave",
        heading: "Half of today's 'AI agencies' changed their homepage last month",
        paragraphs: [
          "Whenever a distribution shift opens up, legacy agencies swap 'SEO' for 'GEO' on their hero banner and keep selling the same 1,200-word offshore blog bundles they sold in 2021. On the engineering side, agencies spin up fragile weekend demos and bill $60,000 without writing a single automated hallucination test.",
          "You can spot the difference in fifteen minutes if you ask concrete operational questions.",
        ],
      },
      {
        id: "seven-questions-for-your-shortlist",
        heading: "Seven questions that expose pretenders fast",
        paragraphs: [
          "Send these before your first proposal review and listen closely to whether the agency gives specific technical answers or retreats into vague jargon:",
        ],
        bullets: [
          "How do you configure OAI-SearchBot versus GPTBot without tripping our legal team's model-training opt-out?",
          "Show us how you measure probabilistic share-of-voice across repeated prompt runs, not a single cherry-picked screenshot.",
          "Who writes our JSON-LD @graph specs and production Next.js or Python pull requests, and what US city do they sit in?",
          "Do OpenAI API keys and ad media spend run on our own billing accounts with zero agency markup?",
          "For Custom GPT or RAG projects, how big is your golden evaluation dataset and what citation groundedness threshold blocks a release?",
          "Who owns the code repository, prompt templates, and prompt tracking sheets if we part ways after one quarter?",
          "What concrete reason would make you tell us NOT to buy a retainer right now?",
        ],
      },
    ],
    faqs: [
      {
        question: "What does a credible US ChatGPT or GEO agency actually cost in 2026?",
        answer:
          "Expect $3,500 to $12,000 for a serious standalone visibility or technical audit, $6,000 to $15,000 per month for dedicated senior US GEO retainers, and $15,000 to $50,000 for scoped production RAG or workflow pilot builds.",
      },
    ],
    relatedServiceSlug: "ai-visibility-audit",
  },
  {
    slug: "zero-data-retention-openai-enterprise-security",
    title: "Zero Data Retention on OpenAI: a practical security checklist for legal and finance teams",
    shortTitle: "OpenAI Zero Data Retention",
    category: "OpenAI Engineering",
    excerpt:
      "How US counsel, compliance officers, and CISOs lock down OpenAI API deployments with ZDR, RBAC retrieval filters, PII redaction, and auditable logs.",
    tldr: [
      "Consumer ChatGPT Plus accounts and standard API defaults do not meet enterprise privilege or HIPAA boundaries, request explicit OpenAI API Zero Data Retention (ZDR) approval first.",
      "Enforce document access permissions inside your vector/SQL query before chunks enter the prompt, never via system-prompt instructions.",
      "Log request metadata, latency, and policy checks inside your own US VPC while redacting raw PII before outbound API calls.",
    ],
    authorId: "david-okonkwo",
    publishedAt: "2026-09-14",
    updatedAt: "2026-11-18",
    readingTimeMinutes: 8,
    featured: false,
    coverImage: "parallaxCorridor",
    keywords: [
      "OpenAI Zero Data Retention checklist",
      "enterprise ChatGPT security USA",
      "SOC 2 OpenAI RAG compliance",
    ],
    sections: [
      {
        id: "stopping-shadow-ai-without-banning-productivity",
        heading: "Banning ChatGPT just pushes client text onto personal phones",
        paragraphs: [
          "Across US law firms, RIAs, and healthcare groups, blanket AI bans fail within thirty days. Analysts still paste clauses and spreadsheets into personal accounts because the time savings are too obvious to ignore.",
          "The only durable security control is giving staff a fast, private internal OpenAI interface inside your own SSO perimeter that beats consumer ChatGPT on firm-specific context while honoring every retention and privilege rule.",
        ],
      },
      {
        id: "five-non-negotiable-controls",
        heading: "Five non-negotiable technical controls before launch",
        paragraphs: [
          "Our engineering team treats these five controls as hard release gates for every regulated US deployment:",
        ],
        bullets: [
          "Executed OpenAI API Zero Data Retention (ZDR) agreement verified on your dedicated organization ID, confirmed to disable 30-day abuse-monitoring payload logging.",
          "Pre-retrieval SSO/RBAC enforcement: filter pgvector/Qdrant document IDs against the authenticated user's exact group ACLs before constructing the context window.",
          "Deterministic PII / SSN / account-number scrubbing middleware running inside your US cloud VPC prior to model egress.",
          "Strict refusal prompts paired with adversarial prompt-injection tests in CI so a malicious PDF cannot exfiltrate sibling records.",
          "Immutable internal audit logs recording user ID, document IDs accessed, token counts, and model version for compliance review.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does OpenAI train models on standard API traffic by default?",
        answer:
          "OpenAI does not train models on API data by default, but standard API endpoints may retain logs briefly for abuse monitoring unless Zero Data Retention (ZDR) is explicitly enabled on your organization.",
      },
    ],
    relatedServiceSlug: "custom-gpt-development",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}
