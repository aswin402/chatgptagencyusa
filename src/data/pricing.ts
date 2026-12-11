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
    name: "Visibility Audit",
    tagline: "Hard baseline evidence across 100 buyer prompts in ten business days.",
    price: "$4,500",
    period: "fixed fee",
    featured: false,
    description:
      "We run 100 commercial prompts across ChatGPT, Perplexity, Claude, and Google AI Overviews, inspect OAI-SearchBot server logs, validate your schema graph, and deliver a 90-day engineering backlog. Fee credited in full if you start a sprint within 30 days.",
    includedSummary:
      "Includes 100-prompt citation baseline, competitor consensus teardown, robots.txt and llms.txt patch specs, JSON-LD audit, and a 60-minute executive readout with Claire Callahan.",
    deliverables: [
      "100 commercial buyer prompts measured across 4 answer engines",
      "Server-log check for GPTBot, OAI-SearchBot, and PerplexityBot",
      "Competitor third-party citation source teardown",
      "Draft llms.txt & JSON-LD @graph implementation specs",
      "90-day prioritized ticket backlog (100% yours to keep)",
    ],
    idealFor: "Marketing and engineering leaders wanting verifiable numbers before signing a retainer.",
    ctaLabel: "Book an audit",
    ctaHref: "/contact?plan=audit",
  },
  {
    id: "growth-sprint",
    name: "GEO & Engineering Partner",
    tagline: "Dedicated senior US architects shipping citation lift, ChatGPT Ads, or Custom GPTs.",
    price: "$8,500",
    period: "per month",
    featured: true,
    description:
      "Our core ongoing engagement pairs a Principal GEO Architect with a senior full-stack OpenAI engineer in Austin or New York. Quarterly sprint commitments with no annual lock-in, weekly prompt telemetry, and direct pass-through pricing on all OpenAI API tokens and ad spend.",
    includedSummary:
      "Includes weekly 250-prompt share-of-voice tracking, production Next.js/schema/llms.txt pull requests, four citation-grade editorial pieces per month, third-party consensus PR, and optional ChatGPT Ads or RAG workflow builds.",
    deliverables: [
      "Dedicated US Principal GEO Architect + Senior OpenAI Engineer",
      "Weekly automated tracking across 250 commercial prompts",
      "Direct PRs for schema, SSR performance, and llms.txt",
      "4 human-researched citation-grade guides or comparison pages monthly",
      "Off-page consensus campaigns & digital PR placements",
      "Direct pass-through OpenAI API & media billing (0% markup)",
    ],
    idealFor: "Funded B2B SaaS, D2C brands, and multi-location US companies building compounding AI pipeline.",
    ctaLabel: "Start a partner call",
    ctaHref: "/contact?plan=partner",
  },
  {
    id: "enterprise-build",
    name: "Enterprise RAG & Agents",
    tagline: "Fixed-scope private OpenAI engineering deployed inside your own US cloud VPC.",
    price: "$18,000",
    period: "starting pilot",
    featured: false,
    description:
      "Scoped fixed-fee builds for custom RAG assistants, OpenAI Business Agents, and human-in-the-loop workflow automation. Delivered in 3–5 weeks with Zero Data Retention setup, automated evaluation suites, and full source-code ownership.",
    includedSummary:
      "Includes architecture spec, ZDR & RBAC enforcement, hybrid vector + lexical search pipeline, 100-case automated hallucination eval harness, and team handoff inside your AWS, GCP, or Azure account.",
    deliverables: [
      "Zero Data Retention OpenAI organization & VPC configuration",
      "Document-level SSO / RBAC permission filtering",
      "Hybrid vector + BM25 retrieval with mandatory source citations",
      "100-case automated regression & groundedness evaluation suite",
      "100% client-owned TypeScript/Python codebase & runbooks",
    ],
    idealFor: "Legal, financial, healthcare, and enterprise operations teams requiring private auditable AI.",
    ctaLabel: "Scope a pilot build",
    ctaHref: "/contact?plan=enterprise",
  },
];

export const pricingTransparencyPolicies = [
  {
    title: "Zero token or ad spend markup",
    detail:
      "Your OpenAI API invoices and ChatGPT Ads spend run on your own billing profile. You see exact token consumption and unit economics on day one.",
  },
  {
    title: "100% US onshore senior delivery",
    detail:
      "Every architect, engineer, and technical writer on your account sits in Austin or New York. We do not pitch with partners and quietly hand the repo to junior offshore contractors.",
  },
  {
    title: "Quarterly terms, never annual traps",
    detail:
      "Retainers run on 90-day quarters with explicit measurable milestones. If we aren't moving real citation share or engineering throughput, you can walk cleanly.",
  },
  {
    title: "Full IP and data ownership",
    detail:
      "Every JSON-LD pipeline, prompt evaluation dataset, llms.txt generator, and RAG repository lives inside your GitHub organization from the first commit.",
  },
];

export const roiDefaults = {
  weeklyManualHours: 45,
  blendedHourlyRate: 85,
  automationCoveragePercent: 60,
  monthlyInboundLeads: 140,
  averageDealValue: 12000,
  aiCitationLeadLiftPercent: 22,
  closeRatePercent: 18,
  pilotInvestment: 18000,
};
