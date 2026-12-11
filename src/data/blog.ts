import type { MediaAssetKey } from "./media";

export type BlogCategory =
  | "ChatGPT Ads"
  | "Shopping & Feeds"
  | "Attribution & CAPI"
  | "Paid + GEO";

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
  "ChatGPT Ads",
  "Shopping & Feeds",
  "Attribution & CAPI",
  "Paid + GEO",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "openai-ads-manager-complete-guide-2026",
    title: "OpenAI Ads Manager in 2026: formats, second-price auctions, and real CPC/CPM benchmarks",
    shortTitle: "OpenAI Ads Manager 2026 guide",
    category: "ChatGPT Ads",
    excerpt:
      "A ground-level breakdown of self-serve OpenAI Ads Manager bidding models, Sponsored Unit character limits, audience eligibility, and verified US cost ranges.",
    tldr: [
      "Self-serve OpenAI Ads Manager replaced early $50k–$200k enterprise pilot minimums with a $25/day US budget floor and a second-price auction.",
      "Benchmark CPMs sit around $25–$60, baseline CPCs average $3–$5 in consumer categories, and competitive B2B SaaS, finance, and legal clicks run $8–$25+.",
      "Ads render strictly below the AI answer for logged-in adult users on Free and Go tiers—never altering the organic model output and never appearing on Plus, Pro, or Enterprise seats.",
    ],
    authorId: "hannah-lindstrom",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-10",
    readingTimeMinutes: 9,
    featured: true,
    coverImage: "blogDesk",
    keywords: [
      "OpenAI Ads Manager 2026",
      "ChatGPT ads pricing CPM CPC",
      "ChatGPT Sponsored Units guide",
      "ChatGPT advertising agency USA",
    ],
    sections: [
      {
        id: "from-enterprise-pilots-to-self-serve",
        heading: "From $200k pilots to a global self-serve second-price auction",
        paragraphs: [
          "During the initial invite-only pilot window, testing ads inside ChatGPT required $50,000 to $200,000 insertion orders negotiated through enterprise holding groups. The rollout of self-serve OpenAI Ads Manager changed the math overnight: US advertisers can now open accounts with a $25/day floor and launch directly into a transparent second-price auction.",
          "In a second-price auction, winning an impression does not mean paying your maximum bid. You pay just enough to beat the next-highest advertiser adjusted for conversational relevance—which makes Context Hint quality and engagement rates far stronger levers than brute-force CPC ceilings.",
        ],
      },
      {
        id: "bidding-models-and-us-cost-benchmarks",
        heading: "Bidding objectives and realistic US CPC / CPM ranges",
        paragraphs: [
          "OpenAI Ads Manager links billing directly to your chosen campaign objective. One detail catches many first-time buyers off guard: Conversion campaigns optimized for Target CPA still bill on valid clicks under the hood rather than per conversion.",
        ],
        table: {
          caption: "2026 OpenAI Ads Manager objectives, billing mechanics, and US market benchmarks",
          headers: ["Campaign Objective", "Billing & Bidding Model", "Observed US Benchmark Range"],
          rows: [
            [
              "Views / Reach",
              "CPM (Cost Per Thousand Impressions)",
              "$25 – $60 CPM depending on audience tightness and vertical",
            ],
            [
              "Clicks / Traffic",
              "CPC / Target CPC (valid user clicks)",
              "$3 – $5 standard consumer baseline; $8 – $25+ B2B SaaS, legal & finance",
            ],
            [
              "Conversions",
              "Target CPA optimization (billed via click model)",
              "3.2% – 9.8% engagement-to-conversion rate when backed by CAPI",
            ],
            [
              "Product Feeds / Shopping",
              "Catalog-driven CPC / Target ROAS pacing",
              "3.0x – 5.1x evergreen to promo ROAS across concentrated top-25 SKUs",
            ],
          ],
        },
      },
      {
        id: "creative-specs-and-audience-rules",
        heading: "Sponsored Unit specs and strict audience boundaries",
        paragraphs: [
          "Every Sponsored Unit renders below the AI response with a clear 'Sponsored' badge. OpenAI enforces tight character ceilings: headlines allow up to 50 characters (sweet spot: 16–24 characters leading with a concrete benefit), descriptions allow up to 100 characters (sweet spot: 32–48 characters answering a constraint), paired with crisp landscape or 1:1 product imagery.",
          "Audience eligibility is equally clear-cut. Ads serve only to logged-in adult accounts (18+) on ChatGPT Free and Go tiers. Paid tiers (Plus, Pro, Business, Enterprise, and Edu), minors, temporary chats, and sensitive personal health or political conversations stay completely ad-free.",
        ],
        callout:
          "Budget discipline rule: separate media spend (paid directly to OpenAI on your card) from flat agency fees, and allocate $5,000–$15,000/month in initial test spend so Target CPA clears learning inside 45 days.",
      },
    ],
    faqs: [
      {
        question: "Why is ChatGPT Ads CTR (~0.91%) so much lower than Google Search (~6.4%)?",
        answer:
          "In ChatGPT, the user gets a complete synthesized answer first instead of a page of blue links they are forced to click. That filters out curiosity clicks—the ~0.91% who click a Sponsored Unit have already narrowed their shortlist and convert at noticeably higher downstream rates.",
      },
      {
        question: "Do ChatGPT Ads influence what the AI writes in its answer?",
        answer:
          "No. OpenAI firewalls its ad delivery auction completely from core LLM generation. Winning the organic citation inside the text requires technical GEO alongside paid Sponsored Units.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-management",
  },
  {
    slug: "context-hints-vs-keywords-chatgpt-ads",
    title: "Context Hints vs. keywords: how to structure ad groups for ChatGPT conversations",
    shortTitle: "Context Hints vs. keywords",
    category: "ChatGPT Ads",
    excerpt:
      "Why copying Google exact-match lists into OpenAI Ads Manager burns budget, and how to write natural-language Context Hints from real sales transcripts.",
    tldr: [
      "OpenAI Ads Manager does not match rigid keyword lists; it matches ad groups semantically using natural-language Context Hints evaluated against the entire chat thread.",
      "High-performing Context Hints describe the buyer's exact constraint, stack, budget band, or switching objection—not generic product categories.",
      "Separating commercial evaluation threads from educational 'how-to' prompts cuts wasted CPC by 30–45% in the first month.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-11-16",
    updatedAt: "2026-12-08",
    readingTimeMinutes: 8,
    featured: true,
    coverImage: "heroStudioTable",
    keywords: [
      "ChatGPT Context Hints",
      "Context Hints vs keywords",
      "OpenAI Ads targeting strategy",
    ],
    sections: [
      {
        id: "why-keyword-thinking-breaks",
        heading: "Why five-word Google keyword thinking fails inside ChatGPT",
        paragraphs: [
          "On legacy search, a buyer types 'SOC 2 compliance software' and triggers every bidder targeting those four words—whether the searcher is a college student writing a term paper or a VP of Security with a $40,000 budget due Friday.",
          "Inside ChatGPT, users write paragraphs over multiple turns. By turn three, the conversation already reveals team headcount, cloud stack, renewal deadline, and current vendor frustration. If your ad group uses vague two-word topic descriptions, you bid blindly on homework questions and miss the qualified evaluation turns.",
        ],
      },
      {
        id: "writing-precision-context-hints",
        heading: "How to write high-intent Context Hints",
        paragraphs: [
          "Pull phrasing straight from Gong discovery recordings, support tickets, and product reviews rather than brainstorming keywords in a spreadsheet. Compare weak keyword-style hints against structured commercial Context Hints:",
        ],
        table: {
          caption: "Weak keyword-style hints vs. high-converting commercial Context Hints",
          headers: ["Vertical", "Weak Keyword Carryover", "Precision Context Hint"],
          rows: [
            [
              "B2B SaaS",
              "Cloud observability tools, APM software",
              "US engineering leads comparing Datadog alternatives for Next.js and OpenTelemetry under $2,000/month with predictable ingest pricing",
            ],
            [
              "D2C Footwear",
              "Best running shoes men",
              "Marathon runners with wide flat feet asking for cushioned breathable trainers lasting past 400 miles with free US exchanges",
            ],
            [
              "FinTech",
              "Business bank account",
              "Series A startup CFOs comparing US corporate treasury sweep accounts with multi-entity QuickBooks sync and FDIC coverage",
            ],
          ],
        },
      },
      {
        id: "starter-context-hint-structure",
        heading: "A clean ad-group blueprint you can ship this week",
        paragraphs: [
          "Split every campaign into three tight intent rings so bids stay proportional to purchase readiness: Competitor Switching, Constraint Comparison, and Problem Troubleshooting.",
        ],
        codeBlock: {
          language: "json",
          filename: "context-hint-ad-group-blueprint.json",
          code: `{
  "ad_group": "saas_switch_from_legacy_apm",
  "bid_strategy": "target_cpc",
  "target_cpc_usd": 11.50,
  "context_hints": [
    "Engineering teams complaining about unexpected Datadog custom metric overages",
    "CTOs shortlisting SOC 2 Type II OpenTelemetry observability vendors for Node and Next.js",
    "Comparing flat-rate log and trace platforms for 30 to 150 developer US teams"
  ],
  "sponsored_unit": {
    "headline_22_chars": "Predictable OTel APM",
    "description_44_chars": "SOC 2 traces & logs. No metric overage fees.",
    "landing_url": "https://yourdomain.com/compare/opentelemetry-pricing?utm_source=chatgpt&utm_medium=cpc&utm_campaign=switch_apm"
  }
}`,
        },
      },
    ],
    faqs: [
      {
        question: "How many Context Hints belong in a single ChatGPT ad group?",
        answer:
          "Keep each ad group focused on 3 to 6 tightly related buyer scenarios that share one tailored Sponsored Unit and one thread-matched landing page. Mixing unrelated buyer personas inside one ad group muddies both copy relevance and CAPI learning.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-management",
  },
  {
    slug: "chatgpt-shopping-product-feeds-playbook",
    title: "ChatGPT Shopping Ads: why rewriting top 25 SKU feeds beats dumping your catalog",
    shortTitle: "ChatGPT Shopping feed math",
    category: "Shopping & Feeds",
    excerpt:
      "How top US Shopify brands hit 4.8x+ blended ROAS by concentrating spend on hero margin SKUs and rewriting product descriptions around conversational use cases.",
    tldr: [
      "Documented early retail winners (Newegg at 3x–7x promo ROAS, Loop Earplugs at 5.1x ROAS, and 90-day Shopify cohorts averaging 4.8x ROAS) share two habits: aggressive SKU focus and rewritten feed copy.",
      "Restricting launch spend to your top 15–25 high-margin SKUs helps OpenAI's bidding model exit learning weeks faster than uploading 10,000 store variants.",
      "Rewriting descriptions to name specific problems, body/room fit, materials, and warranties lifts conversion rates 40–60% over raw Shopify product descriptions.",
    ],
    authorId: "hannah-lindstrom",
    publishedAt: "2026-11-10",
    updatedAt: "2026-12-07",
    readingTimeMinutes: 8,
    featured: true,
    coverImage: "workCommerceStill",
    keywords: [
      "ChatGPT shopping ads",
      "ChatGPT product feed optimization",
      "Shopify ChatGPT Ads ROAS",
    ],
    sections: [
      {
        id: "the-catalog-dump-trap",
        heading: "Why dumping your entire Shopify store breaks ROAS",
        paragraphs: [
          "Most e-commerce managers connect their existing Google Shopping feed directly into OpenAI Ads Manager, push all 4,000 SKUs live on a $300/day budget, and conclude two weeks later that ChatGPT Shopping does not convert.",
          "The math explains the failure immediately: spreading $300/day across thousands of SKUs gives each item pennies of spend and zero statistical conversion density. Worse, Google Shopping titles are stuffed with rigid brand/MPN tokens that fail when a shopper asks ChatGPT for 'non-toxic cookware that won't warp on an induction stove.'",
        ],
      },
      {
        id: "rewriting-feeds-for-conversational-matching",
        heading: "Before and after: rewriting a product feed for ChatGPT",
        paragraphs: [
          "Keep your core Shopify or Merchant Center export for live price, stock status, GTIN, and square 1:1 imagery, then layer a supplemental feed that rewrites descriptions around who the product fits and what problem it solves.",
        ],
        table: {
          caption: "Default Shopify catalog copy vs. ChatGPT use-case supplemental feed copy",
          headers: ["Feed Field", "Raw Store Default", "ChatGPT Use-Case Rewrite"],
          rows: [
            [
              "Title",
              "Kestrel Pro Series 10-Pc Set - Silver",
              "PFAS-Free 5-Ply Stainless Cookware Set for Induction & Gas (10-Pc)",
            ],
            [
              "Description",
              "Crafted for modern kitchens with sleek brushed steel styling and timeless design.",
              "Built for home cooks replacing scratched nonstick pans. Heavy 5-ply stainless base resists warping on high-heat induction, dishwasher safe, backed by a lifetime US warranty.",
            ],
            [
              "SKU Count Active",
              "1,400 all-store variants",
              "Top 18 high-margin hero SKUs (>58% gross margin, >4.6 review score)",
            ],
          ],
        },
      },
      {
        id: "always-on-plus-promo-layering",
        heading: "Layering evergreen feeds with promotional CPC bursts",
        paragraphs: [
          "Following the playbook demonstrated by early retail leaders like Newegg (scaling from 3x over 28 days to 7x ROAS during a two-week promotional push), keep a disciplined always-on feed collecting CAPI checkout signal year-round, then spin up time-boxed promotional ad groups with explicit price-drop headlines during US holiday and payday windows.",
        ],
      },
    ],
    faqs: [
      {
        question: "What image aspect ratio converts best in ChatGPT Shopping Ads?",
        answer:
          "Use clean, high-contrast square 1:1 product photos on warm or uncluttered backgrounds with zero overlaid promotional badges, paired with landscape lifestyle heroes where multi-image Sponsored Units render.",
      },
    ],
    relatedServiceSlug: "chatgpt-shopping-product-feeds",
  },
  {
    slug: "openai-pixel-capi-incrementality-attribution",
    title: "Measuring ChatGPT Ads without vanity metrics: OpenAI Pixel, CAPI, and holdout tests",
    shortTitle: "OpenAI Pixel, CAPI & holdouts",
    category: "Attribution & CAPI",
    excerpt:
      "How to wire deduplicated server-side Conversions API events, sync HubSpot/Salesforce SQL stages, and prove incremental ROAS when buyers return via direct search.",
    tldr: [
      "Browser-only pixels miss 15–30% of iOS/privacy-browser checkouts and cannot tell OpenAI's Target CPA engine which B2B form fills actually became qualified demos.",
      "Deduplicated OpenAI Pixel + server-side Conversions API (CAPI) paired with clean UTMs solves signal loss inside both D2C checkouts and B2B CRMs.",
      "Always validate platform-reported conversions with 45-day US geographic holdouts or multi-touch reconciliation (Triple Whale / BigQuery) to capture delayed branded return visits.",
    ],
    authorId: "marcus-delgado",
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-05",
    readingTimeMinutes: 9,
    featured: false,
    coverImage: "workEnterpriseBoardroom",
    keywords: [
      "OpenAI Conversions API CAPI",
      "OpenAI Pixel setup",
      "ChatGPT ads attribution holdout",
    ],
    sections: [
      {
        id: "why-last-click-understates-chatgpt",
        heading: "Why conversational discovery breaks last-click GA4",
        paragraphs: [
          "A typical US buyer asks ChatGPT for vendor comparisons on their phone during lunch, taps your Sponsored Unit to check pricing, screenshots your comparison table for Slack, and types your domain directly on a work laptop two days later.",
          "Last-click Google Analytics credits that conversion to Direct or Branded Search. Meanwhile, native platform dashboards without holdouts can over-claim branded buyers. The fix is engineering both layers: deterministic server-side CAPI for bidding optimization, and matched-market holdouts for CFO truth.",
        ],
      },
      {
        id: "deduplicated-capi-event-pattern",
        heading: "Deduplicated OpenAI Pixel + CAPI event architecture",
        paragraphs: [
          "Generate one deterministic UUID event_id per checkout or demo booking, fire it simultaneously through the browser OpenAI Pixel and your backend CAPI endpoint, and push hashed email plus CRM stage value so Target CPA optimizes on qualified revenue.",
        ],
        codeBlock: {
          language: "typescript",
          filename: "send-openai-capi-conversion.ts",
          code: `interface CapiConversionPayload {
  event_id: string; // Matches browser OpenAI Pixel event_id for deduplication
  event_name: "Purchase" | "QualifiedDemo" | "Lead";
  event_time: number; // Unix timestamp (seconds)
  action_source: "website" | "crm_offline";
  event_source_url: string;
  user_data: {
    em_sha256: string; // Normalized lowercase SHA-256 email
    client_ip_address?: string;
    click_id?: string; // Captured from landing query param
  };
  custom_data: {
    currency: "USD";
    value: number; // Net order margin or weighted pipeline value
    content_ids?: string[];
  };
}`,
        },
      },
      {
        id: "running-a-45-day-geo-holdout",
        heading: "Designing a clean 45-day US geo-holdout",
        paragraphs: [
          "Once monthly media crosses $15,000, hold back ChatGPT Ads delivery across 15–20% of statistically matched US DMAs for 45 days while holding Google and Meta spend flat. Comparing total direct + branded + paid checkouts between exposed and holdout metros reveals exact incremental ROAS.",
        ],
      },
    ],
    faqs: [
      {
        question: "What UTM structure should we standardize across OpenAI Ads Manager?",
        answer:
          "Use utm_source=chatgpt, utm_medium=cpc (or cpm), utm_campaign=<objective_vertical>, and utm_content=<context_hint_cluster>_<creative_id> so GA4, HubSpot, and BigQuery roll up cleanly without mixing paid clicks into organic chatgpt.com referrals.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-tracking-attribution",
  },
  {
    slug: "chatgpt-ad-creative-specs-and-copy-math",
    title: "ChatGPT Sponsored Unit copywriting: 24-character headlines and landing pages that convert",
    shortTitle: "Sponsored Unit copy & CRO",
    category: "ChatGPT Ads",
    excerpt:
      "Inside OpenAI's 50-character title and 100-character copy constraints: why peer-tone specificity and sub-1s thread-matched landing pages double conversion rates.",
    tldr: [
      "OpenAI caps Sponsored Unit headlines at 50 characters (best results: 16–24 characters) and descriptions at 100 characters (best results: 32–48 characters).",
      "Drop billboard adjectives and exclamation points—state the exact qualifying constraint (integration, price floor, warranty, or shipping speed) in the first six words.",
      "Pair every ad group with a sub-1.0s mobile LCP landing page repeating the exact comparison above the fold.",
    ],
    authorId: "david-okonkwo",
    publishedAt: "2026-10-25",
    updatedAt: "2026-12-03",
    readingTimeMinutes: 7,
    featured: false,
    coverImage: "heroFacade",
    keywords: [
      "ChatGPT ad creative specs",
      "ChatGPT Sponsored Unit copywriting",
      "conversational landing page CRO",
    ],
    sections: [
      {
        id: "the-50-and-100-character-discipline",
        heading: "Writing inside 16–24 character headlines and 32–48 character copy",
        paragraphs: [
          "Although OpenAI Ads Manager permits up to 50 characters in a Sponsored Unit title and 100 characters in the description, mobile chat viewports truncate verbose cards cleanly after the first clause. The highest-converting units read like a concise engineer's footnote right below the model's answer.",
        ],
        table: {
          caption: "Generic PPC ad copy vs. ChatGPT Sponsored Unit native copy",
          headers: ["Element", "Imported Google Copy (Weak)", "Native Sponsored Unit (Strong)"],
          rows: [
            ["Headline (16–24 chars)", "#1 Best Cloud Security Platform!!", "SOC 2 Docs in 14 Days"],
            ["Description (32–48 chars)", "Transform your business today with award-winning AI.", "Auto-collects AWS & GitHub evidence. $650/mo."],
            ["Landing Page Destination", "4.2s corporate homepage with generic hero", "0.8s /soc2-aws-github comparison page with pricing"],
          ],
        },
      },
      {
        id: "mobile-lcp-under-one-second",
        heading: "Why sub-second landing speed makes or breaks mobile ChatGPT clicks",
        paragraphs: [
          "The majority of ChatGPT Free and Go traffic occurs inside the iOS and Android apps. When a shopper taps a Sponsored Unit inside an in-app browser, a heavy 4-second page loses over half its clicks before paint finishes. We ship lightweight Next.js edge templates hitting sub-0.8s mobile LCP with immediate CAPI instrumentation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Should we reuse Meta video or text-heavy display creatives in ChatGPT Ads?",
        answer:
          "No. ChatGPT's reading surface is quiet and text-led. Loud text-overlay graphics look jarring below an AI answer; clean product shots or simple editorial diagrams consistently outperform busy social ad banners.",
      },
    ],
    relatedServiceSlug: "conversational-landing-pages",
  },
  {
    slug: "paid-ads-vs-organic-geo-chatgpt-budget-split",
    title: "Why buying ChatGPT Ads never buys an organic citation — and how to split your 2026 budget",
    shortTitle: "Paid Ads vs. Organic GEO",
    category: "Paid + GEO",
    excerpt:
      "OpenAI firewalls Ads Manager from organic answers and keeps Plus, Pro, and Enterprise seats ad-free. Here is how US CMOs combine both channels cleanly.",
    tldr: [
      "OpenAI's ad stack operates independently of LLM reasoning: paying for Sponsored Units never changes which brands ChatGPT recommends in its text answer.",
      "Paid tiers (Plus, Pro, Business, Enterprise, Edu) see zero ads—meaning B2B teams running Ads Manager alone miss senior buyers on corporate seats.",
      "Pairing Paid ChatGPT Ads (immediate demand capture on Free/Go tiers) with Organic GEO (OAI-SearchBot crawlability + JSON-LD + consensus PR) creates full-tier ownership.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-10-18",
    updatedAt: "2026-12-02",
    readingTimeMinutes: 7,
    featured: false,
    coverImage: "parallaxCorridor",
    keywords: [
      "ChatGPT Ads vs GEO",
      "ChatGPT Free vs Enterprise ads",
      "Paid and organic AI search strategy",
    ],
    sections: [
      {
        id: "the-tier-coverage-gap",
        heading: "The audience gap nobody talks about in ChatGPT Ads pitches",
        paragraphs: [
          "If you sell consumer cookware, travel, or local services, the vast majority of your US addressable buyers sit on ChatGPT Free and Go tiers—where Sponsored Units and product feeds deliver massive daily reach.",
          "If you sell $25,000/year B2B SaaS or corporate legal advisory, your audience splits across both sides: startup founders and SMBs researching on Free/Go tiers (reachable via Sponsored Units), and enterprise VPs sitting inside ad-free ChatGPT Plus, Pro, Business, or Enterprise workspaces (reachable ONLY through organic GEO citations).",
        ],
      },
      {
        id: "how-to-split-budget-by-business-model",
        heading: "Recommended Paid ChatGPT Ads vs. Organic GEO splits",
        paragraphs: [
          "Stop treating paid AI advertising and organic GEO as competing line items. Allocate according to where your buyers actually sit:",
        ],
        table: {
          caption: "Recommended 2026 ChatGPT Ads vs. Organic GEO allocation by US business model",
          headers: ["Business Model", "Paid ChatGPT Ads Share", "Organic GEO Share", "Primary Moat"],
          rows: [
            ["D2C / Shopify Commerce", "75% (Shopping Feeds + CAPI)", "25% (Product schema + reviews)", "Top-25 SKU feed ROAS & seasonal CPC"],
            ["SMB & Mid-Market B2B SaaS", "55% (Context Hint CPC/CPA)", "45% (Comparison docs + OAI-SearchBot)", "Free/Go capture + paid-seat citations"],
            ["Enterprise B2B / Regulated Legal", "35% (Compliant Free/Go reach)", "65% (Entity authority + third-party PR)", "Organic dominance on ad-free Enterprise seats"],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Do organic citations increase click-through rates on our Sponsored Unit right below?",
        answer:
          "Yes. When ChatGPT names your brand organically inside the answer and your Sponsored Unit renders directly beneath with transparent pricing or a direct booking link, buyers treat the card as the natural next step rather than an interruption.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-geo-audit",
  },
  {
    slug: "chatgpt-ads-policy-compliance-sensitive-verticals",
    title: "ChatGPT Ads eligibility and exclusions: navigating Free/Go tiers, health, finance, and policy walls",
    shortTitle: "ChatGPT Ads policy & exclusions",
    category: "Paid + GEO",
    excerpt:
      "Exactly where OpenAI allows Sponsored Units, which health and political threads stay blocked, and how regulated US brands build compliant AI acquisition.",
    tldr: [
      "OpenAI strictly blocks ad delivery on personal/mental health conversations, politics, temporary chat sessions, and accounts belonging to users under 18.",
      "Financial, legal, and consumer wellness brands can run compliant campaigns when Context Hints and landing disclosures stay cleanly inside commercial product/service bounds.",
      "Whenever a buyer prompt crosses into an excluded topic, organic OAI-SearchBot citations remain the only compliant visibility channel.",
    ],
    authorId: "claire-callahan",
    publishedAt: "2026-10-08",
    updatedAt: "2026-11-28",
    readingTimeMinutes: 6,
    featured: false,
    coverImage: "ctaTower",
    keywords: [
      "ChatGPT ads policy restrictions",
      "OpenAI ads health finance compliance",
      "ChatGPT ads exclusions 2026",
    ],
    sections: [
      {
        id: "hard-delivery-exclusions",
        heading: "Where Sponsored Units will never render",
        paragraphs: [
          "Before forecasting impression volume for a US client, we map every proposed Context Hint against OpenAI's delivery exclusions. Unlike legacy search networks that quietly take your bid and disapprove individual keywords later, OpenAI excludes entire conversational contexts automatically:",
        ],
        bullets: [
          "Paid subscription tiers: ChatGPT Plus, Pro, Business, Enterprise, and Edu remain strictly ad-free.",
          "Minors and ephemeral sessions: accounts under 18 and temporary chats receive zero ads.",
          "Sensitive personal threads: personal medical/mental health advice and political discussions are excluded from ad auctions.",
        ],
      },
      {
        id: "staying-compliant-in-finance-and-wellness",
        heading: "Practical playbook for US FinTech, legal, and wellness advertisers",
        paragraphs: [
          "For US FinTechs and commercial law firms, keep Context Hints focused on transparent B2B or financial product comparisons (treasury accounts, SaaS DPA counsel, accounting software) with upfront fee disclosures and clean legal review sign-off. For healthcare clinics where patient-symptom prompts sit behind ad exclusions, shift 80%+ of budget into organic GEO entity consolidation and accurate MedicalClinic schema.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a wellness or fitness e-commerce brand run ChatGPT Shopping Ads?",
        answer:
          "Yes—gear, running shoes, ergonomic furniture, cookware, and general consumer wellness equipment run cleanly when Context Hints focus on product specs and athletic or home use cases rather than medical diagnosis or treatment claims.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-geo-audit",
  },
  {
    slug: "how-to-vet-chatgpt-ads-agency-usa",
    title: "How to vet a ChatGPT Ads agency in the US without paying for recycled Google Ads",
    shortTitle: "Vetting a ChatGPT Ads agency",
    category: "ChatGPT Ads",
    excerpt:
      "Six sharp questions to expose agencies claiming '5 years of ChatGPT Ads experience' or hiding 15–20% media spend markups behind buzzwords.",
    tldr: [
      "Self-serve OpenAI Ads Manager launched recently—walk away from any agency claiming multi-year ChatGPT Ads tenure instead of showing live Context Hint and CAPI execution.",
      "Demand flat monthly retainers with 0% media spend markup and direct client ownership of your OpenAI Ads Manager account and Pixel.",
      "Verify the agency explicitly separates Paid ChatGPT Ads from Organic GEO and measures true incrementality via CAPI + holdout testing.",
    ],
    authorId: "hannah-lindstrom",
    publishedAt: "2026-09-28",
    updatedAt: "2026-11-24",
    readingTimeMinutes: 7,
    featured: false,
    coverImage: "heroStrategyRoom",
    keywords: [
      "hire ChatGPT ads agency USA",
      "best ChatGPT advertising agency checklist",
      "OpenAI Ads agency red flags",
    ],
    sections: [
      {
        id: "the-instant-rebrand-problem",
        heading: "Why half of today's 'ChatGPT Ads agencies' are just rebranded PPC shops",
        paragraphs: [
          "The week self-serve OpenAI Ads Manager opened globally, hundreds of legacy search agencies swapped their hero headlines to promise ChatGPT Ads dominance while keeping the exact same percentage-of-spend billing, keyword spreadsheets, and junior offshore account coordinators.",
          "You can separate real US paid AI specialists from opportunists in fifteen minutes with six direct questions.",
        ],
      },
      {
        id: "six-vetting-questions",
        heading: "Six questions for your agency shortlist",
        paragraphs: [
          "Send these before your proposal call and listen for exact operational mechanics:",
        ],
        bullets: [
          "Show us how you structure ad-group Context Hints instead of legacy keyword lists—and how you keep student/research clicks out of B2B auctions.",
          "How do you handle e-commerce product feeds: do you dump our whole catalog or isolate top 15–25 margin SKUs with rewritten use-case descriptions?",
          "Who writes and tests our deduplicated OpenAI Pixel + server-side Conversions API (CAPI) pipeline and CRM offline conversion sync?",
          "Do you charge a flat retainer or a 15–20% cut of media spend—and does the OpenAI Ads Manager account sit 100% under our corporate billing?",
          "How do you explain lower native CTR (~0.91%) to our CFO and prove incremental ROAS beyond last-click GA4?",
          "How do you capture ad-free ChatGPT Plus, Pro, and Enterprise buyers who never see Sponsored Units?",
        ],
      },
    ],
    faqs: [
      {
        question: "What do credible US ChatGPT Ads agencies charge in 2026?",
        answer:
          "Boutique AI-performance shops typically charge $1,500–$5,500/month in flat management retainers (plus separate direct media spend to OpenAI), while full-funnel Ads + landing-page + GEO scale retainers run $8,500–$12,000+/month for higher-spend accounts.",
      },
    ],
    relatedServiceSlug: "chatgpt-ads-geo-audit",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}
