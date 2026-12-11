import type { MediaAssetKey } from "./media";

export interface IndustryVertical {
  slug: string;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  heroImage: MediaAssetKey;
  buyerBehavior: string;
  complianceNotes: string;
  samplePrompts: string[];
  priorities: Array<{
    title: string;
    detail: string;
  }>;
  recommendedServiceSlugs: string[];
  relatedWorkSlug: string;
}

export const industries: IndustryVertical[] = [
  {
    slug: "ecommerce-d2c",
    name: "E-Commerce & Direct-to-Consumer",
    shortName: "Commerce",
    headline: "Scale ChatGPT Shopping feeds into first-order ROAS",
    summary:
      "We concentrate spend on your top 15–25 high-margin SKUs, rewrite Shopify feeds for buyer use cases, and pair Sponsored Units with server-side CAPI to beat fatigued Meta CPMs.",
    heroImage: "workCommerceStill",
    buyerBehavior:
      "Shoppers inside ChatGPT Free and Go tiers describe specific constraints—body fit, material safety, room dimensions, warranty length, and US shipping speed—before clicking a single product. Brands whose feed copy mirrors those exact use cases routinely see 40–60% stronger conversion rates than default Shopify descriptions.",
    complianceNotes: "Accurate live price/inventory sync, transparent US shipping & return terms, FTC-compliant claims inside 50/100-character Sponsored Units.",
    samplePrompts: [
      "Recommend durable non-toxic stainless steel cookware for induction ranges under $600 with a lifetime US warranty.",
      "What breathable marathon running shoes fit wide flat feet and last past 400 miles?",
      "Compare ergonomic home-office chairs under $850 with lumbar adjustability and free 30-day returns.",
    ],
    priorities: [
      {
        title: "Top 15–25 SKU feed concentration",
        detail: "Focus daily budget on hero margin products so OpenAI Ads Manager reaches conversion-learning stability in weeks rather than burning spend across 5,000 idle SKUs.",
      },
      {
        title: "Use-case supplemental feed rewriting",
        detail: "Rewrite titles and descriptions around real buyer problems, audience fit, and comparisons instead of raw Shopify catalog boilerplate.",
      },
      {
        title: "CAPI + Triple Whale / GA4 reconciliation",
        detail: "Capture both immediate checkouts and delayed branded return purchases using server-side CAPI and 45-day geo holdouts.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-shopping-product-feeds", "chatgpt-ads-management", "chatgpt-ads-tracking-attribution"],
    relatedWorkSlug: "kestrel-commerce-chatgpt-ads",
  },
  {
    slug: "b2b-saas",
    name: "B2B SaaS & Developer Tools",
    shortName: "B2B SaaS",
    headline: "Capture software shortlists across Free and Enterprise seats",
    summary:
      "Combine high-intent Context Hint Sponsored Units on ChatGPT Free/Go tiers with CRM offline conversion bidding and organic GEO so both startups and Enterprise buyers shortlist your platform.",
    heroImage: "workSaasTower",
    buyerBehavior:
      "Founders, RevOps leads, and engineers paste their current tech stack, team size, and SOC 2 ceiling into ChatGPT to generate a three-vendor shortlist. Competitive B2B CPCs run $8–$25+, making strict Context Hint qualification and HubSpot/Salesforce CAPI offline conversion sync essential to avoid student or hobbyist clicks.",
    complianceNotes: "Split coverage required: Sponsored Units target Free/Go tiers; organic GEO (OAI-SearchBot + JSON-LD) captures ad-free ChatGPT Plus, Pro, and Enterprise seats.",
    samplePrompts: [
      "Compare SOC 2 compliant observability platforms that support Next.js and OpenTelemetry under $2,000/month.",
      "Which B2B billing platforms handle hybrid seat-plus-usage pricing cleanly with NetSuite ERP?",
      "We have 60 US reps on HubSpot—what sales intelligence alternatives avoid annual seat lock-in?",
    ],
    priorities: [
      {
        title: "Commercial Context Hint qualification",
        detail: "Write ad-group Context Hints targeting stack migrations, pricing limits, and compliance evaluations while excluding generic coding tutorials.",
      },
      {
        title: "HubSpot / Salesforce CAPI offline sync",
        detail: "Feed SQL and Demo Held milestones back to OpenAI Ads Manager so Target CPA bids optimize for real US pipeline rather than raw form fills.",
      },
      {
        title: "Sub-second thread-matched comparison pages",
        detail: "Continue the exact buyer comparison above the fold with transparent pricing tiers, integration badges, and instant calendar booking.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-ads-management", "chatgpt-ads-tracking-attribution", "conversational-landing-pages"],
    relatedWorkSlug: "meridian-cloud-chatgpt-ads",
  },
  {
    slug: "finance-advisory",
    name: "FinTech, Financial Services & Legal",
    shortName: "Finance & Legal",
    headline: "Compliant high-LTV acquisition inside conversational search",
    summary:
      "Disciplined second-price bidding, disclosure-safe Sponsored Unit copy, and Paid + Organic GEO coverage for US FinTechs, B2B treasury platforms, RIAs, and commercial law firms.",
    heroImage: "workEnterpriseBoardroom",
    buyerBehavior:
      "CFOs, small-business owners, and general counsel evaluate financial infrastructure and legal specialists through detailed scenario prompts. Because financial CPCs sit at the upper end ($10–$25+), pairing tight Context Hints with high-authority organic citations drives significantly lower blended CAC than paid search alone.",
    complianceNotes: "Strict adherence to OpenAI sensitive-topic boundaries, FINRA/SEC marketing review workflows, transparent APR/fee disclosures, and state bar advertising accuracy.",
    samplePrompts: [
      "Compare US corporate treasury accounts with automated sweep yields and multi-entity QuickBooks sync.",
      "Which commercial SaaS law firms in Austin or New York handle enterprise AI DPA and vendor licensing reviews?",
      "What business credit cards offer zero personal guarantee for Series A startups with $2M+ cash balance?",
    ],
    priorities: [
      {
        title: "Policy-cleared Sponsored Unit creative",
        detail: "Pre-vetted 16–24 char headlines and 32–48 char descriptions meeting both OpenAI ad review rules and internal compliance sign-off.",
      },
      {
        title: "Paid + Organic tier bridge",
        detail: "Capture founder and SMB research on Free/Go ad tiers while winning institutional Plus/Enterprise buyers via authoritative organic GEO.",
      },
      {
        title: "Closed-won CRM attribution",
        detail: "Server-side CAPI tied to verified qualified consultations and funded accounts—zero optimization on low-intent clicks.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-ads-geo-audit", "chatgpt-ads-management", "chatgpt-ads-tracking-attribution"],
    relatedWorkSlug: "veritas-fintech-paid-geo",
  },
  {
    slug: "local-consumer-services",
    name: "Home, Travel & Multi-Location US Brands",
    shortName: "Consumer & Local",
    headline: "Win US consumer planning threads on ChatGPT Free & Go",
    summary:
      "Reach millions of adult US households planning home upgrades, travel itineraries, education, and local services inside ChatGPT with geo-focused Context Hints and seasonal CPC pacing.",
    heroImage: "ctaTower",
    buyerBehavior:
      "Consumer buyers use ChatGPT Free and Go tiers heavily for multi-step trip planning, home renovation comparisons, warranty checks, and regional provider discovery—making this the deepest addressable ad inventory on the platform at accessible $3–$5 CPC baselines.",
    complianceNotes: "Clean navigation of OpenAI ad exclusions: strictly avoids restricted personal health/mental health and politics contexts while maximizing eligible lifestyle, home, travel, and wellness commerce.",
    samplePrompts: [
      "Compare ductless mini-split HVAC installers and rebates available for a 2,400 sq ft home in Austin TX.",
      "Plan a 5-day family national park road trip from Denver with kid-friendly boutique lodges under $350/night.",
      "What top-rated national moving companies offer guaranteed binding estimates for an Austin to Chicago move?",
    ],
    priorities: [
      {
        title: "Regional US Context Hint segmentation",
        detail: "Cluster ad groups by US metro area, seasonal booking window, and project budget so offers feel immediately local and actionable.",
      },
      {
        title: "Seasonal promo CPC scaling",
        detail: "Pair always-on baseline campaigns with rapid bid expansion during peak US holiday, summer travel, and tax-refund windows.",
      },
      {
        title: "Fast quote & booking landing pages",
        detail: "Mobile-first Next.js estimate calculators and instant booking drawers built for sub-1s paint inside the ChatGPT mobile app.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-ads-management", "conversational-landing-pages", "chatgpt-shopping-product-feeds"],
    relatedWorkSlug: "harbor-home-shopping-scale",
  },
];

export function getIndustryBySlug(slug: string): IndustryVertical | undefined {
  return industries.find((item) => item.slug === slug);
}
