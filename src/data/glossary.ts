export interface GlossaryTerm {
  slug: string;
  term: string;
  acronym?: string;
  category: "OpenAI Ads Manager" | "Creative & Feeds" | "Tracking & Attribution" | "Paid + Organic GEO";
  definition: string;
  whyItMatters: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "openai-ads-manager",
    term: "OpenAI Ads Manager",
    category: "OpenAI Ads Manager",
    definition:
      "OpenAI's self-serve advertising platform allowing US and global brands to run Sponsored Units and product-feed campaigns beneath ChatGPT answers using CPM, CPC, Target CPC, and Target CPA bidding.",
    whyItMatters:
      "Replaced early $50k–$200k enterprise pilot minimums with accessible self-serve auctions starting at $25/day in the US, opening conversational ad inventory to mid-market D2C and B2B teams.",
    relatedHref: "/services/chatgpt-ads-management",
    relatedLabel: "ChatGPT Ads Management",
  },
  {
    slug: "context-hints",
    term: "Context Hints",
    category: "OpenAI Ads Manager",
    definition:
      "Ad-group level natural-language descriptions of buyer scenarios, product use cases, constraints, and objections that guide OpenAI's semantic matching engine inside active ChatGPT threads—replacing legacy exact-match keyword lists.",
    whyItMatters:
      "Well-written Context Hints filter out low-intent student or informational queries and focus budget on high-intent commercial buying threads.",
    relatedHref: "/blog/context-hints-vs-keywords-chatgpt-ads",
    relatedLabel: "Context Hints vs. Keywords guide",
  },
  {
    slug: "sponsored-unit",
    term: "Sponsored Unit",
    category: "Creative & Feeds",
    definition:
      "ChatGPT's native text-and-image ad card rendered cleanly beneath an AI-generated response with an explicit 'Sponsored' label, capped at 50-character headlines and 100-character descriptions.",
    whyItMatters:
      "Strictly separated from the organic AI response—meaning concise 16–24 character benefit leads and crisp constraint proof carry the entire click decision.",
    relatedHref: "/blog/chatgpt-ad-creative-specs-and-copy-math",
    relatedLabel: "Sponsored Unit copy math",
  },
  {
    slug: "second-price-auction",
    term: "Second-Price Auction",
    category: "OpenAI Ads Manager",
    definition:
      "The bidding mechanism behind OpenAI Ads Manager where the winning advertiser pays only slightly more than the next-highest competing bid adjusted for conversational relevance.",
    whyItMatters:
      "Strong Context Hint relevance and higher engagement rates let disciplined brands win placements below bloated competitor ceiling bids.",
    relatedHref: "/blog/openai-ads-manager-complete-guide-2026",
    relatedLabel: "2026 OpenAI Ads guide",
  },
  {
    slug: "target-cpc-and-target-cpa",
    term: "Target CPC & Target CPA",
    category: "OpenAI Ads Manager",
    definition:
      "Automated bidding strategies inside OpenAI Ads Manager that dynamically pace bids toward an average cost-per-click or cost-per-acquisition goal. Conversion-optimized Target CPA campaigns still bill via clicks under the hood.",
    whyItMatters:
      "Automated Target CPA only works when backed by clean, high-volume OpenAI Pixel and server-side CAPI conversion events.",
    relatedHref: "/services/chatgpt-ads-management",
    relatedLabel: "ChatGPT Ads Management",
  },
  {
    slug: "free-and-go-inventory",
    term: "Free & Go Ad Inventory",
    category: "OpenAI Ads Manager",
    definition:
      "The eligible logged-in adult (18+) ChatGPT user tiers where Sponsored Units and product feeds deliver. Paid subscriptions (Plus, Pro, Business, Enterprise, and Edu) remain strictly ad-free.",
    whyItMatters:
      "B2B brands must pair Free/Go paid ads with organic GEO so they do not miss executive buyers sitting on ad-free Plus or Enterprise seats.",
    relatedHref: "/blog/paid-ads-vs-organic-geo-chatgpt-budget-split",
    relatedLabel: "Paid vs. Organic budget split",
  },
  {
    slug: "sponsored-organic-firewall",
    term: "Sponsored-Organic Firewall",
    category: "Paid + Organic GEO",
    definition:
      "OpenAI's strict architectural boundary ensuring that paid ad spend and Sponsored Unit bids never influence or bias the core LLM's organic text answer.",
    whyItMatters:
      "You cannot buy an organic ChatGPT recommendation through Ads Manager. Owning the full screen requires running Paid Ads alongside technical Organic GEO.",
    relatedHref: "/services/chatgpt-ads-geo-audit",
    relatedLabel: "Ads & GEO Readiness Audit",
  },
  {
    slug: "policy-exclusion-guardrails",
    term: "Policy Exclusion Guardrails",
    category: "OpenAI Ads Manager",
    definition:
      "OpenAI's delivery blocks prohibiting Sponsored Units from rendering inside sensitive conversation topics (such as personal or mental health and politics), temporary chats, or accounts under age 18.",
    whyItMatters:
      "Healthcare, legal, and financial marketers must structure compliant commercial Context Hints and rely on organic GEO where ad placements are restricted.",
    relatedHref: "/blog/chatgpt-ads-policy-compliance-sensitive-verticals",
    relatedLabel: "Policy & exclusions guide",
  },
  {
    slug: "product-feed-concentration",
    term: "SKU Feed Concentration (Top 15–25)",
    category: "Creative & Feeds",
    definition:
      "Restricting initial ChatGPT Shopping feed campaigns to your 15–25 highest-margin, strongest-review SKUs rather than syncing an entire multi-thousand-item e-commerce catalog.",
    whyItMatters:
      "Concentrating spend gives OpenAI's bidding model enough conversion events per SKU to exit learning quickly and lift blended ROAS.",
    relatedHref: "/services/chatgpt-shopping-product-feeds",
    relatedLabel: "Shopping & Product Feeds",
  },
  {
    slug: "use-case-feed-rewriting",
    term: "Use-Case Feed Rewriting",
    category: "Creative & Feeds",
    definition:
      "Building a supplemental product feed that rewrites standard Shopify or Google Merchant titles and descriptions around concrete buyer problems, fit constraints, and comparisons.",
    whyItMatters:
      "Early US retail cohorts show 40–60% conversion lifts when feed copy matches conversational prompts instead of generic store boilerplate.",
    relatedHref: "/blog/chatgpt-shopping-product-feeds-playbook",
    relatedLabel: "Product Feeds playbook",
  },
  {
    slug: "thread-matched-landing-page",
    term: "Thread-Matched Landing Page",
    category: "Creative & Feeds",
    definition:
      "A fast-loading (<1.0s mobile LCP) destination page tailored to a specific Context Hint ad group that immediately confirms the exact specs, price floor, and proof the user just discussed in ChatGPT.",
    whyItMatters:
      "Sending deep-funnel conversational clicks to a slow generic homepage destroys message continuity and doubles bounce rates.",
    relatedHref: "/services/conversational-landing-pages",
    relatedLabel: "Thread-Matched Landing Pages",
  },
  {
    slug: "native-conversational-ctr",
    term: "Native Conversational CTR",
    acronym: "CTR",
    category: "Tracking & Attribution",
    definition:
      "The percentage of Sponsored Unit impressions that generate valid user clicks inside ChatGPT—typically averaging around 0.91%, noticeably lower than legacy Google Search (~6.4%).",
    whyItMatters:
      "Low CTR inside ChatGPT is normal rather than a creative failure: users read the AI answer first and click only when seriously ready to compare or purchase.",
    relatedHref: "/blog/openai-pixel-capi-incrementality-attribution",
    relatedLabel: "CAPI & Attribution guide",
  },
  {
    slug: "openai-pixel",
    term: "OpenAI Pixel",
    category: "Tracking & Attribution",
    definition:
      "OpenAI's client-side browser tracking tag installed on advertiser domains to measure page views, lead submissions, add-to-carts, and completed checkouts originating from ChatGPT Ads.",
    whyItMatters:
      "Provides baseline event tracking, though it should always be paired with server-side CAPI to recover signal lost to Safari ITP and ad blockers.",
    relatedHref: "/services/chatgpt-ads-tracking-attribution",
    relatedLabel: "Pixel, CAPI & Attribution",
  },
  {
    slug: "openai-conversions-api",
    term: "OpenAI Conversions API",
    acronym: "CAPI",
    category: "Tracking & Attribution",
    definition:
      "A direct server-to-server event endpoint transmitting deduplicated checkout, SQL, Demo Held, and Closed-Won conversions from your backend or CRM straight into OpenAI Ads Manager.",
    whyItMatters:
      "Feeds verified revenue and B2B pipeline quality back into Target CPA bidding while surviving browser cookie restrictions.",
    relatedHref: "/blog/openai-pixel-capi-incrementality-attribution",
    relatedLabel: "Read CAPI architecture guide",
  },
  {
    slug: "incrementality-holdout",
    term: "Matched-Market Holdout Test",
    category: "Tracking & Attribution",
    definition:
      "An experiment withholding ChatGPT Ads from a randomized set of US metros or prompt clusters for 30–45 days to quantify net-new lift above organic search and direct return traffic.",
    whyItMatters:
      "Separates genuine incremental revenue from platform attribution claiming credit for branded buyers who would have converted anyway.",
    relatedHref: "/services/chatgpt-ads-tracking-attribution",
    relatedLabel: "Measurement & Holdout service",
  },
  {
    slug: "blended-roas",
    term: "Blended ROAS & Multi-Touch Lift",
    acronym: "ROAS",
    category: "Tracking & Attribution",
    definition:
      "Total attributed revenue—including immediate clicks plus delayed direct or branded search returns verified via holdout or multi-touch analytics—divided by direct OpenAI media spend.",
    whyItMatters:
      "Because conversational discovery often finishes on desktop hours later, last-click GA4 alone routinely understates true ChatGPT Ads return.",
  },
  {
    slug: "generative-engine-optimization",
    term: "Generative Engine Optimization",
    acronym: "GEO",
    category: "Paid + Organic GEO",
    definition:
      "Engineering technical crawlability, JSON-LD entity graphs, extractable spec tables, and third-party review consensus so ChatGPT Search cites your brand organically inside answers.",
    whyItMatters:
      "The essential organic partner to ChatGPT Ads—capturing ad-free Plus, Pro, and Enterprise users while reinforcing credibility right above your Sponsored Unit.",
    relatedHref: "/services/chatgpt-ads-geo-audit",
    relatedLabel: "Ads & GEO Readiness Audit",
  },
  {
    slug: "prompt-fan-out",
    term: "Prompt Fan-Out",
    category: "Paid + Organic GEO",
    definition:
      "The hidden sub-queries ChatGPT generates from a single buyer prompt to check pricing, compliance, alternatives, and reviews before composing its answer and selecting ad context.",
    whyItMatters:
      "Mapping fan-out branches uncovers both high-converting Context Hints for paid ad groups and content gaps for organic GEO.",
  },
  {
    slug: "oai-searchbot-vs-gptbot",
    term: "OAI-SearchBot vs. GPTBot",
    category: "Paid + Organic GEO",
    definition:
      "OpenAI's separate web crawlers: OAI-SearchBot indexes live pages for ChatGPT Search citations and ad landing verification, while GPTBot collects public text for model training.",
    whyItMatters:
      "Keeping OAI-SearchBot and ChatGPT-User allowed while toggling GPTBot independently preserves live organic visibility and ad review health.",
  },
  {
    slug: "llms-txt",
    term: "llms.txt Manifest",
    category: "Paid + Organic GEO",
    definition:
      "A clean root markdown index at /llms.txt listing canonical product, pricing, feed, policy, and research URLs in plain text for AI search crawlers and retrieval tools.",
    whyItMatters:
      "Eliminates navigation noise so AI systems resolve your brand facts, pricing, and offers accurately across both organic search and paid landing audits.",
    relatedHref: "/llms.txt",
    relatedLabel: "Inspect our live /llms.txt",
  },
];
