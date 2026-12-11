import type { MediaAssetKey } from "./media";

export interface CaseStudy {
  slug: string;
  clientLabel: string;
  title: string;
  descriptor: string;
  year: string;
  category: "GEO & Search" | "ChatGPT Ads" | "Enterprise RAG";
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
    slug: "meridian-cloud-geo",
    clientLabel: "Meridian Cloud Systems",
    title: "B2B DevOps Citation Lift",
    descriptor: "SaaS GEO architecture",
    year: "2026",
    category: "GEO & Search",
    industry: "B2B SaaS & Developer Tools",
    engagementType: "90-Day GEO Sprint + Retainer",
    duration: "12 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "How a Series B infrastructure software team moved from 6% to 54% recommendation share across 180 commercial ChatGPT and Perplexity vendor-shortlist prompts.",
    challenge:
      "Meridian ranked on page one of Google for core category keywords, yet sales reps heard weekly that enterprise architects asked ChatGPT for deployment alternatives and never saw Meridian listed. A log check showed OAI-SearchBot blocked by an outdated WAF rule and product comparison pages hidden behind client-side tabs.",
    intervention: [
      "Whitelisted OAI-SearchBot and PerplexityBot at the CDN edge while keeping GPTBot training opt-out intact.",
      "Rebuilt 14 core product, integration, and competitor comparison pages with server-rendered specification tables and validated SoftwareApplication + FAQPage JSON-LD.",
      "Published a structured llms.txt index pointing directly to canonical pricing, SOC 2 security docs, and architecture benchmarks.",
      "Executed third-party consensus placement across four developer documentation hubs and verified G2/PeerSpot category attributes.",
    ],
    stack: ["Next.js App Router", "Cloudflare Edge Rules", "Schema.org @graph", "llms.txt", "180-Prompt Weekly Eval Harness"],
    results: [
      { whole: "54", decimal: ".2", unit: "%", label: "Share-of-voice across 180 commercial ChatGPT prompts (up from 6.1%)" },
      { whole: "3", decimal: ".1", unit: "x", label: "Increase in self-reported AI-sourced qualified enterprise demos" },
      { whole: "34", unit: "days", label: "Elapsed time from technical crawl fixes to first primary ChatGPT citation" },
    ],
    stripImages: ["workSaasTower", "heroFacade", "heroStudioTable", "heroAtrium"],
    heroImage: "workSaasTower",
    serviceSlugs: ["chatgpt-seo-geo", "ai-visibility-audit"],
  },
  {
    slug: "kestrel-commerce-chatgpt-ads",
    clientLabel: "Kestrel Goods Co.",
    title: "Conversational Paid Acquisition",
    descriptor: "D2C ChatGPT Ads",
    year: "2026",
    category: "ChatGPT Ads",
    industry: "E-Commerce & D2C",
    engagementType: "ChatGPT Ads + Catalog Feed Engineering",
    duration: "90 days",
    isIllustrativeBlueprint: true,
    summary:
      "Shifting 18% of rising Meta paid-social spend into intent-matched ChatGPT conversational placements and structured product feeds for a US home-goods brand.",
    challenge:
      "Rising Meta CPMs compressed Kestrel's first-order contribution margin by 22% year over year. High-intent shoppers were increasingly asking ChatGPT for durable non-toxic kitchenware comparisons before visiting any retail site.",
    intervention: [
      "Structured OpenAI Business catalog feeds with material testing certifications, warranty terms, and exact dimensions rather than ad copy slogans.",
      "Built 12 conversational creative clusters tied to specific buyer troubleshooting prompts (heat tolerance, dishwasher safety, US warranty).",
      "Shipped dedicated comparison landing pages loading in under 700ms with side-by-side material specs and direct cart handoff.",
      "Measured true incrementality via 45-day geographic holdout splits alongside existing Google Shopping campaigns.",
    ],
    stack: ["OpenAI Ad Placements", "Shopify Storefront API", "Next.js Edge Landing Pages", "Server-Side CAPI", "Geo Holdout Testing"],
    results: [
      { whole: "3", decimal: ".4", unit: "x", label: "Verified return on ad spend across conversational mid-funnel clusters" },
      { whole: "29", unit: "%", label: "Reduction in blended first-order customer acquisition cost over 90 days" },
      { whole: "11", unit: "days", label: "Launch velocity from creative mapping and feed cleanup to live delivery" },
    ],
    stripImages: ["workCommerceStill", "ctaHallway", "blogDesk", "heroStrategyRoom"],
    heroImage: "workCommerceStill",
    serviceSlugs: ["chatgpt-advertising", "ai-workflow-automation"],
  },
  {
    slug: "alderson-legal-rag",
    clientLabel: "Alderson & Pike LLP",
    title: "Zero-Retention Legal RAG",
    descriptor: "Private OpenAI deployment",
    year: "2026",
    category: "Enterprise RAG",
    industry: "Legal, Finance & Advisory",
    engagementType: "Custom GPT & Enterprise RAG Build",
    duration: "5 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "Deploying an internal, matter-scoped OpenAI retrieval assistant over 420,000 precedent clauses with strict Zero Data Retention and page-level citation verification.",
    challenge:
      "Associates spent 6–9 hours per transaction hunting prior redlines across legacy document management folders, while general counsel forbade pasting client language into consumer ChatGPT seats.",
    intervention: [
      "Provisioned an isolated OpenAI API organization under executed Zero Data Retention terms inside the firm's existing Azure US-East VPC.",
      "Built layout-aware clause chunking preserving section numbering, exhibit cross-references, and ethical-wall matter permissions.",
      "Combined pgvector dense embeddings with BM25 legal-term matching and forced verbatim quotation links on every claim.",
      "Validated 140 partner-authored test prompts in an automated CI eval suite achieving zero fabricated citations before rollout.",
    ],
    stack: ["OpenAI Responses API (ZDR)", "TypeScript / Bun", "PostgreSQL + pgvector", "Azure US-East VPC", "SSO RBAC Enforcement"],
    results: [
      { whole: "99", decimal: ".1", unit: "%", label: "Verified clause citation accuracy across 140 partner-graded eval queries" },
      { whole: "6", decimal: ".4", unit: "hrs", label: "Average research time saved per associate per complex commercial review" },
      { whole: "0", unit: "bytes", label: "Client matter data retained for model training under enforced ZDR policy" },
    ],
    stripImages: ["workEnterpriseBoardroom", "parallaxCorridor", "ctaTower", "heroAtrium"],
    heroImage: "workEnterpriseBoardroom",
    serviceSlugs: ["custom-gpt-development", "ai-workflow-automation"],
  },
  {
    slug: "harbor-health-citations",
    clientLabel: "Harbor Specialty Clinics",
    title: "Multi-Location Answer Authority",
    descriptor: "Healthcare GEO & triage",
    year: "2025",
    category: "GEO & Search",
    industry: "Healthcare & Multi-Location Services",
    engagementType: "AI Visibility Audit + Multi-State GEO",
    duration: "10 weeks",
    isIllustrativeBlueprint: true,
    summary:
      "Consolidating clinical entity profiles across 18 US clinics so local patients asking ChatGPT for board-certified specialists receive accurate locations, insurance lists, and booking links.",
    challenge:
      "Patients across Texas and Illinois asking ChatGPT for specialist recommendations were shown outdated clinic addresses and wrong insurer networks scraped from stale third-party directories.",
    intervention: [
      "Audited 220 regional patient queries across ChatGPT Search and Google AI Overviews to catalog every hallucinated address and insurer mismatch.",
      "Unified MedicalClinic, Physician, and FAQPage JSON-LD across all 18 location pages with verifiable board credentials and accepted plan tables.",
      "Synchronized authoritative citation profiles across Healthgrades, state medical boards, and hospital network directories that LLMs cross-verify.",
      "Launched a HIPAA-safe non-PHI conversational pre-visit FAQ assistant reducing front-desk call volume on insurance eligibility questions.",
    ],
    stack: ["Next.js", "MedicalClinic Schema @graph", "Directory Entity Sync", "Multi-City Prompt Monitor"],
    results: [
      { whole: "81", unit: "%", label: "Share of target regional specialist queries citing accurate clinic details" },
      { whole: "44", unit: "%", label: "Drop in repetitive front-desk insurance and prep phone calls" },
      { whole: "18", unit: "clinics", label: "Unified under one validated, continuously monitored entity graph" },
    ],
    stripImages: ["ctaTower", "heroFacade", "parallaxCorridor", "workEnterpriseBoardroom"],
    heroImage: "ctaTower",
    serviceSlugs: ["ai-visibility-audit", "chatgpt-seo-geo"],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
