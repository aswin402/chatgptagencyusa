import type { MediaAssetKey } from "./media";

export interface CaseStudy {
  slug: string;
  clientLabel: string;
  title: string;
  descriptor: string;
  year: string;
  category: "ChatGPT Ads" | "Shopping Feeds" | "Paid + GEO";
  industry: string;
  engagementType: string;
  duration: string;
  isIllustrativeBlueprint: boolean;
  summary: string;
  challenge: string;
  intervention: string[];
  stack: string[];
  results: Array<{
    whole: string;
    decimal?: string;
    unit: string;
    label: string;
  }>;
  stripImages: MediaAssetKey[];
  heroImage: MediaAssetKey;
  serviceSlugs: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "kestrel-commerce-chatgpt-ads",
    clientLabel: "Kestrel Goods Co.",
    title: "Top-25 SKU Shopping Feed ROAS",
    descriptor: "D2C ChatGPT Shopping Ads",
    year: "2026",
    category: "Shopping Feeds",
    industry: "E-Commerce & D2C",
    engagementType: "Shopping Feed Engineering + OpenAI Ads Manager",
    duration: "90 days",
    isIllustrativeBlueprint: true,
    summary:
      "Concentrating $18k/month of US retail media onto 18 high-margin cookware SKUs with rewritten use-case descriptions and server-side CAPI to clear 4.8x blended ROAS.",
    challenge:
      "Rising Meta CPMs eroded Kestrel's first-order margin by 22% year over year. Their first in-house ChatGPT test dumped all 1,400 Shopify variants with generic marketing blurbs, stalling below 1.6x ROAS.",
    intervention: [
      "Pruned the OpenAI Ads Manager catalog down to the top 18 contribution-margin SKUs to concentrate conversion learning signal.",
      "Rewrote supplemental feed titles and descriptions around real buyer prompts (induction safety, PFAS-free stainless specs, lifetime US warranty) rather than brand slogans.",
      "Deployed deduplicated OpenAI Pixel + server-side CAPI synced to Shopify Checkout and Triple Whale for multi-touch reconciliation.",
      "Shipped three sub-second Next.js comparison landing pages and verified true incremental lift using a 45-day US geographic holdout.",
    ],
    stack: ["OpenAI Product Feeds", "Shopify Storefront API", "OpenAI Pixel + CAPI", "Next.js Edge Pages", "45-Day Geo Holdout"],
    results: [
      { whole: "4", decimal: ".8", unit: "x", label: "Blended ROAS across concentrated top-18 SKU product-feed campaigns at 90 days" },
      { whole: "46", unit: "%", label: "Conversion-rate lift after rewriting catalog descriptions for buyer use cases" },
      { whole: "29", unit: "%", label: "Reduction in blended first-order customer acquisition cost versus legacy paid social" },
    ],
    stripImages: ["workCommerceStill", "ctaHallway", "blogDesk", "heroStrategyRoom"],
    heroImage: "workCommerceStill",
    serviceSlugs: ["chatgpt-shopping-product-feeds", "chatgpt-ads-tracking-attribution"],
  },
  {
    slug: "meridian-cloud-chatgpt-ads",
    clientLabel: "Meridian Cloud Systems",
    title: "B2B SaaS Context Hint Pipeline",
    descriptor: "OpenAI Ads + HubSpot CAPI",
    year: "2026",
    category: "ChatGPT Ads",
    industry: "B2B SaaS & Developer Tools",
    engagementType: "Context Hint Architecture + CRM Offline Sync",
    duration: "12 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "Replacing $18–$28 non-brand Google Ads clicks with 42 natural-language Context Hint ad groups and HubSpot CAPI offline conversion bidding to cut cost per qualified demo by 31%.",
    challenge:
      "Meridian paid $24+ CPC on crowded non-brand Google Search terms while technical founders and DevOps leads increasingly asked ChatGPT to shortlist SOC 2 observability vendors before ever opening Google.",
    intervention: [
      "Mapped 42 commercial Context Hint clusters directly from Gong call transcripts (Next.js OpenTelemetry setup, Datadog bill shock, SOC 2 retention caps).",
      "Wrote tight 16–24 character benefit headlines and 32–48 character constraint copy within OpenAI's Sponsored Unit spec, eliminating student/hobbyist click waste.",
      "Wired HubSpot SQL and Demo Held milestones into OpenAI Conversions API (CAPI) so Target CPA bidding optimized for sales-qualified pipeline.",
      "Built sub-second thread-matched comparison landing pages showing transparent monthly tier math above the fold.",
    ],
    stack: ["OpenAI Ads Manager", "Context Hint Matrices", "HubSpot Offline CAPI", "Target CPC / Target CPA", "Next.js Comparison Pages"],
    results: [
      { whole: "31", decimal: ".4", unit: "%", label: "Lower cost per sales-qualified demo compared against non-brand Google Search" },
      { whole: "7", decimal: ".6", unit: "%", label: "Click-to-qualified-demo conversion rate on thread-matched comparison pages" },
      { whole: "12", unit: "days", label: "Launch time from Context Hint taxonomy and HubSpot CAPI setup to live bids" },
    ],
    stripImages: ["workSaasTower", "heroFacade", "heroStudioTable", "heroAtrium"],
    heroImage: "workSaasTower",
    serviceSlugs: ["chatgpt-ads-management", "conversational-landing-pages"],
  },
  {
    slug: "harbor-home-shopping-scale",
    clientLabel: "Harbor Home Goods",
    title: "Always-On + Seasonal CPC Scaling",
    descriptor: "Retail Promo Bidding",
    year: "2026",
    category: "Shopping Feeds",
    industry: "Home, Travel & Multi-Location US Brands",
    engagementType: "Always-On Product Feeds + Seasonal Promo Push",
    duration: "8 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "Pairing an evergreen 22-SKU ChatGPT Shopping feed baseline with an aggressive two-week US promotional CPC push to scale seasonal return on ad spend past 5.1x.",
    challenge:
      "Harbor saw steady evergreen sales from ChatGPT product feeds around 3.1x ROAS, but lacked the bid structure, creative rotation, and landing-page speed to capture surging US holiday research threads without blowing out CPCs.",
    intervention: [
      "Separated evergreen top-22 margin SKUs from dedicated two-week promotional ad groups with fresh 20-character offer headlines.",
      "Implemented dynamic promo pricing attributes inside the supplemental product feed synced hourly from Shopify inventory.",
      "Pre-loaded high-intent seasonal Context Hints around gift constraints, shipping cutoffs, and room-sizing comparisons.",
      "Tracked full-funnel checkout lift across mobile ChatGPT app clickers and 14-day direct return sessions via server-side CAPI.",
    ],
    stack: ["OpenAI Product Feeds", "Seasonal CPC Pacing", "Shopify Inventory Sync", "Server-Side CAPI", "GA4 Multi-Touch"],
    results: [
      { whole: "5", decimal: ".1", unit: "x", label: "Documented promotional-window ROAS up from 3.1x evergreen baseline" },
      { whole: "6", decimal: ".8", unit: "%", label: "Engagement-to-checkout conversion rate across seasonal shopping clusters" },
      { whole: "0", decimal: ".7", unit: "sec", label: "Median mobile LCP on promotional landing pages inside the ChatGPT app" },
    ],
    stripImages: ["ctaTower", "heroFacade", "parallaxCorridor", "workCommerceStill"],
    heroImage: "ctaTower",
    serviceSlugs: ["chatgpt-shopping-product-feeds", "conversational-landing-pages"],
  },
  {
    slug: "veritas-fintech-paid-geo",
    clientLabel: "Veritas Treasury",
    title: "Paid + Organic Answer Ownership",
    descriptor: "FinTech Ads & GEO Split",
    year: "2026",
    category: "Paid + GEO",
    industry: "FinTech, Financial Services & Legal",
    engagementType: "Full-Funnel Ads + Organic GEO Scale",
    duration: "14 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "Solving ChatGPT's ad-tier split by pairing compliance-cleared Sponsored Units on Free/Go tiers with OAI-SearchBot organic citations across ad-free Plus and Enterprise CFO seats.",
    challenge:
      "Veritas wanted to reach startup founders on ChatGPT Free/Go tiers AND enterprise treasury directors on ad-free ChatGPT Business and Enterprise tiers—where Sponsored Units cannot appear—while meeting strict financial disclosure rules.",
    intervention: [
      "Built policy-vetted Sponsored Units and Context Hints targeting SMB and Series A founder treasury questions on ChatGPT Free/Go tiers.",
      "Wired server-side CAPI back to funded-account milestones in Salesforce to keep $14–$19 FinTech CPCs disciplined.",
      "Unblocked OAI-SearchBot on server-rendered yield/fee spec tables and deployed JSON-LD @graph + /llms.txt so organic answers cited Veritas on ad-free paid seats.",
      "Measured combined Free/Go paid attribution alongside weekly 150-prompt organic share-of-voice tracking.",
    ],
    stack: ["OpenAI Ads Manager", "Salesforce Offline CAPI", "OAI-SearchBot GEO", "JSON-LD @graph", "Weekly 150-Prompt Eval"],
    results: [
      { whole: "52", decimal: ".4", unit: "%", label: "Organic ChatGPT share-of-voice on ad-free Plus & Enterprise CFO prompts" },
      { whole: "38", unit: "%", label: "Lower blended funded-account CAC combining Free/Go Ads with organic GEO" },
      { whole: "100", unit: "%", label: "Compliance approval rate across financial disclosure and OpenAI ad reviews" },
    ],
    stripImages: ["workEnterpriseBoardroom", "parallaxCorridor", "ctaTower", "heroAtrium"],
    heroImage: "workEnterpriseBoardroom",
    serviceSlugs: ["chatgpt-ads-geo-audit", "chatgpt-ads-management"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
