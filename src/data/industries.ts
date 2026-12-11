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
    slug: "b2b-saas",
    name: "B2B SaaS & Developer Tools",
    shortName: "B2B SaaS",
    headline: "Get shortlisted when buyers compare software in ChatGPT",
    summary:
      "Technical buyers ask ChatGPT to compare security certifications, API limits, pricing tiers, and integration trade-offs before ever filling out a demo form.",
    heroImage: "workSaasTower",
    buyerBehavior:
      "Engineering leaders and RevOps buyers run multi-turn comparison prompts: pasting their current stack, asking which three vendors fit SOC 2 Type II constraints, and requesting an honest pros-and-cons matrix. If your docs and pricing are opaque, the model picks your louder competitor.",
    complianceNotes: "SOC 2 Type II documentation indexing, public vs. gated docs split, accurate API rate-limit tables.",
    samplePrompts: [
      "Compare the top 5 SOC 2 compliant observability platforms that work cleanly with Next.js and OpenTelemetry under $2,000/month.",
      "Which B2B billing platforms support hybrid seat-plus-usage pricing without building custom Stripe webhook infrastructure?",
      "What are the honest drawbacks of migrating from Zendesk to an AI-native support desk for a 40-person US team?",
    ],
    priorities: [
      {
        title: "Machine-readable pricing & spec tables",
        detail: "Structured HTML tables and JSON-LD so OAI-SearchBot extracts exact plan tiers, limits, and integrations without hallucinating outdated figures.",
      },
      {
        title: "Documentation llms.txt & developer answers",
        detail: "Canonical markdown indexes and technical benchmarks that answer engineering comparison prompts directly.",
      },
      {
        title: "Documentation-grounded support GPTs",
        detail: "Internal and customer-facing RAG assistants synced nightly with your changelog and API reference.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-seo-geo", "custom-gpt-development", "ai-visibility-audit"],
    relatedWorkSlug: "meridian-cloud-geo",
  },
  {
    slug: "ecommerce-d2c",
    name: "E-Commerce & Direct-to-Consumer",
    shortName: "Commerce",
    headline: "Turn ChatGPT shopping queries into first-order profit",
    summary:
      "We structure product feeds, review consensus, and conversational ChatGPT Ads so US consumer brands win high-intent buying threads at healthy unit economics.",
    heroImage: "workCommerceStill",
    buyerBehavior:
      "Shoppers describe constraints instead of keywords, material safety, room dimensions, body fit, warranty length, and shipping speed. Brands with flat marketing blurbs lose to merchants whose specs, third-party tests, and buyer reviews answer those exact edge cases.",
    complianceNotes: "FTC endorsement alignment, accurate pricing/availability schema, transparent return and warranty data.",
    samplePrompts: [
      "What is the most durable non-toxic stainless steel cookware set made for induction ranges under $600?",
      "Recommend breathable running shoes for wide flat feet that last past 400 miles and ship free in the US.",
      "Compare direct-to-consumer ergonomic office chairs with a 10-year warranty versus refurbished Herman Miller.",
    ],
    priorities: [
      {
        title: "OpenAI catalog & Product schema precision",
        detail: "Clean structured attributes for materials, dimensions, care instructions, stock status, and verified review aggregates.",
      },
      {
        title: "Conversational ChatGPT Ads campaigns",
        detail: "Troubleshooting-first ad creative paired with fast comparison landing pages and geo-holdout incrementality tests.",
      },
      {
        title: "Automated post-purchase & sizing agents",
        detail: "Order-aware GPT assistants handling fit questions, returns, and exchange routing without irritating shoppers.",
      },
    ],
    recommendedServiceSlugs: ["chatgpt-advertising", "chatgpt-seo-geo", "ai-workflow-automation"],
    relatedWorkSlug: "kestrel-commerce-chatgpt-ads",
  },
  {
    slug: "legal-finance",
    name: "Legal, Finance & Advisory",
    shortName: "Legal & Finance",
    headline: "Private OpenAI engineering built for zero data leakage",
    summary:
      "For US law firms, RIAs, accounting practices, and corporate finance teams that need verifiable document synthesis and authoritative partner visibility without compromising privilege.",
    heroImage: "workEnterpriseBoardroom",
    buyerBehavior:
      "General counsel and CFOs demand two distinct outcomes: airtight Zero Data Retention inside internal OpenAI tooling, and spotless entity authority when prospective clients research specialized US counsel or advisory firms in ChatGPT.",
    complianceNotes: "OpenAI ZDR contractual enforcement, ethical-wall RBAC filtering, FINRA/SEC marketing review compatibility, state bar advertising accuracy.",
    samplePrompts: [
      "Which mid-market US commercial law firms in Austin or New York specialize in AI vendor licensing and SaaS DPA negotiation?",
      "Summarize indemnity cap deviations across these 14 prior master service agreements with exact section citations.",
      "Compare outsourced CFO advisory models for a $15M ARR US software company preparing for Series B.",
    ],
    priorities: [
      {
        title: "VPC-isolated RAG over precedent libraries",
        detail: "Matter-scoped retrieval with mandatory page/clause links and strict refusal behavior when evidence is absent.",
      },
      {
        title: "Partner credential & entity consolidation",
        detail: "Person, LegalService, and authoritative publication markup eliminating inaccurate partner bios in AI search.",
      },
      {
        title: "Automated intake & diligence workflows",
        detail: "Human-approved document extraction that turns 90-page vendor packets into structured exception tables in minutes.",
      },
    ],
    recommendedServiceSlugs: ["custom-gpt-development", "ai-workflow-automation", "ai-visibility-audit"],
    relatedWorkSlug: "alderson-legal-rag",
  },
  {
    slug: "healthcare-local",
    name: "Healthcare & Multi-Location Services",
    shortName: "Healthcare",
    headline: "Keep patient answers accurate across every US clinic",
    summary:
      "We fix hallucinated clinic addresses, insurer lists, and specialist recommendations across ChatGPT Search while automating non-PHI patient prep and intake queues.",
    heroImage: "ctaTower",
    buyerBehavior:
      "Patients increasingly ask ChatGPT which local specialists accept their insurance, what wait times look like, and how to prepare for a procedure. Stale directories cause models to send patients to closed locations or competing hospital systems.",
    complianceNotes: "Strict HIPAA boundary enforcement (zero PHI in public prompts or unexecuted BAA endpoints), accurate clinician licensing data.",
    samplePrompts: [
      "Find board-certified orthopedic knee specialists in Austin TX who accept Blue Cross Blue Shield PPO.",
      "What are the top-rated outpatient imaging centers near downtown Chicago with weekend MRI appointments?",
      "What questions should I ask before scheduling a first consultation at a multi-specialty cardiology clinic?",
    ],
    priorities: [
      {
        title: "Multi-location entity & directory consensus",
        detail: "Synchronized hours, insurance panels, physician credentials, and MedicalClinic schema across every regional site.",
      },
      {
        title: "Regional prompt share-of-voice tracking",
        detail: "City-by-city prompt monitoring across ChatGPT Search and Google AI Overviews catching inaccuracies early.",
      },
      {
        title: "Privacy-safe scheduling & prep automation",
        detail: "Non-PHI conversational intake assistants answering insurance, parking, and fasting prep questions 24/7.",
      },
    ],
    recommendedServiceSlugs: ["ai-visibility-audit", "chatgpt-seo-geo", "ai-workflow-automation"],
    relatedWorkSlug: "harbor-health-citations",
  },
];

export function getIndustryBySlug(slug: string): IndustryVertical | undefined {
  return industries.find((item) => item.slug === slug);
}
