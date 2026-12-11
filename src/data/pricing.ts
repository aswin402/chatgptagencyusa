export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  featured?: boolean;
  description: string;
  includedSummary: string;
  deliverables: string[];
  idealFor: string;
  ctaLabel: string;
  ctaHref: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "audit",
    name: "ChatGPT Ads Audit",
    tagline: "Launch-ready Context Hints, 100-prompt baseline, and CAPI spec in ten business days.",
    price: "$3,500",
    period: "fixed fee",
    featured: false,
    description:
      "We map 100 commercial buyer prompts across ChatGPT, check OpenAI Ads policy eligibility, build your initial Context Hint ad groups and 50/100-char creative pack, model realistic vertical CPCs/ROAS, and audit organic OAI-SearchBot gaps. Credited in full toward any monthly retainer started within 30 days.",
    includedSummary:
      "Includes 100-prompt auction & organic readout, Context Hint taxonomy, top-25 SKU feed audit, OpenAI Pixel/CAPI tracking spec, and a 60-minute strategy review with Claire Callahan.",
    deliverables: [
      "100 commercial prompts audited across Free/Go ad surfaces & organic answers",
      "Launch-ready Context Hint matrix & 16–24 / 32–48 char native copy drafts",
      "90-day vertical CPC, CPM, and break-even ROAS financial model",
      "OpenAI Pixel, Conversions API (CAPI) & UTM implementation spec",
      "Organic GEO & OAI-SearchBot crawl readiness checklist (100% yours to keep)",
    ],
    idealFor: "CMOs and growth leaders wanting clear unit economics and an executable blueprint before committing media spend.",
    ctaLabel: "Book an ads audit",
    ctaHref: "/contact?plan=audit",
  },
  {
    id: "partner",
    name: "ChatGPT Ads Growth Partner",
    tagline: "Dedicated US paid AI media buyer & feed/CAPI engineer scaling profitable pipeline.",
    price: "$5,500",
    period: "per month",
    featured: true,
    description:
      "Our flagship flat-fee retainer for US brands spending $5k to $30k/month directly inside OpenAI Ads Manager. Includes full Context Hint optimization, second-price Target CPC/CPA bidding, top-25 SKU product feed management, server-side CAPI & CRM attribution, and monthly organic GEO companion updates.",
    includedSummary:
      "Includes dedicated Austin/NYC Paid AI Director + Tracking Engineer, bi-weekly Sponsored Unit creative & Context Hint sprints, CAPI + HubSpot/Shopify reconciliation, and 0% media spend markup.",
    deliverables: [
      "Dedicated US Paid AI Director + CAPI / Product Feed Engineer",
      "Full OpenAI Ads Manager execution (CPM, Target CPC & Target CPA)",
      "Bi-weekly Context Hint expansion & 50/100-char creative split tests",
      "Top 15–25 SKU supplemental product feed rewriting & promo pacing",
      "OpenAI Pixel, CAPI & CRM offline conversion maintenance",
      "Monthly organic GEO citation monitoring & 0% media spend markup",
    ],
    idealFor: "Growth-stage US D2C Shopify stores and B2B SaaS teams scaling $5k–$30k/mo in direct OpenAI media.",
    ctaLabel: "Start a partner call",
    ctaHref: "/contact?plan=partner",
  },
  {
    id: "scale",
    name: "Full-Funnel Ads + GEO Scale",
    tagline: "High-spend OpenAI Ads, custom thread landing pages, holdout testing, and full GEO.",
    price: "$10,500",
    period: "per month",
    featured: false,
    description:
      "Built for category leaders allocating $30k+/month in direct ChatGPT media who want simultaneous paid Sponsored Unit dominance on Free/Go tiers and organic citation ownership across ad-free Plus, Pro, and Enterprise seats.",
    includedSummary:
      "Includes multi-product feed engineering, two bespoke sub-second Next.js thread landing pages monthly, 45-day geo-holdout incrementality studies, and full technical GEO + consensus PR.",
    deliverables: [
      "Unlimited OpenAI Ads Manager campaign & multi-SKU feed architecture",
      "2 bespoke sub-second Next.js thread-matched landing pages per month",
      "Quarterly 45-day matched-market incrementality holdout studies",
      "Full organic ChatGPT Search GEO (JSON-LD @graph, /llms.txt, consensus PR)",
      "Weekly executive blended ROAS, incremental CAC & share-of-voice readout",
    ],
    idealFor: "Mid-market and enterprise US advertisers owning both paid placements and organic answers nationwide.",
    ctaLabel: "Scope scale tier",
    ctaHref: "/contact?plan=scale",
  },
];

export const pricingTransparencyPolicies = [
  {
    title: "0% media spend markup, always",
    detail:
      "Your OpenAI Ads Manager account runs on your own US corporate payment method. We charge a flat monthly fee—never a percentage of spend that rewards wasted impressions.",
  },
  {
    title: "100% US onshore senior buyers & engineers",
    detail:
      "Every media strategist, feed architect, and CAPI engineer on your account works from Austin or New York. No partner pitch followed by junior offshore handoffs.",
  },
  {
    title: "Quarterly sprints, never annual traps",
    detail:
      "Retainers run on 90-day quarters anchored to incremental CAC, blended ROAS, and verified pipeline milestones. Walk cleanly if unit economics do not clear target.",
  },
  {
    title: "You own every account, pixel, and feed",
    detail:
      "Your OpenAI Ads Manager account, historical auction data, supplemental product feeds, CAPI pipelines, and Next.js landing pages stay 100% inside your organization.",
  },
];

export const roiDefaults = {
  monthlyMediaSpend: 15000,
  averageCpc: 4.5,
  conversionRatePercent: 6.2,
  averageOrderOrDealValue: 480,
  closeRatePercent: 100,
  agencyRetainer: 5500,
};
