import type { MediaAssetKey } from "./media";

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceOffering {
  slug: string;
  name: string;
  shortName: string;
  serviceType: string;
  headline: string;
  summary: string;
  audience: string;
  startingPrice: string;
  typicalTimeline: string;
  heroImage: MediaAssetKey;
  problemStatement: string;
  engineeringApproach: string;
  deliverables: ServiceDeliverable[];
  stack: string[];
  outcomes: Array<{
    whole: string;
    decimal?: string;
    caption: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedWorkSlugs: string[];
  relatedBlogSlugs: string[];
  seoKeywords: string[];
}

export const services: ServiceOffering[] = [
  {
    slug: "chatgpt-seo-geo",
    name: "ChatGPT SEO & GEO",
    shortName: "ChatGPT SEO",
    serviceType: "Generative Engine Optimization",
    headline: "Win brand citations inside ChatGPT answers",
    summary:
      "We engineer your technical crawl posture, entity structure, and third-party consensus so ChatGPT Search, Perplexity, and Claude recommend your brand on commercial buyer prompts.",
    audience: "US B2B SaaS, mid-market commerce, and multi-location service brands losing pipeline to zero-click AI answers.",
    startingPrice: "$6,500 / month",
    typicalTimeline: "First measured citation lift in 30–60 days",
    heroImage: "workSaasTower",
    problemStatement:
      "Ranking fourth on Google no longer saves a sales quarter when half your buyers ask ChatGPT to build their vendor shortlist. Most agency retainers still chase keyword volume while OAI-SearchBot hits JavaScript walls, thin comparison pages, and inconsistent third-party reviews.",
    engineeringApproach:
      "We start with a 150-prompt commercial fan-out matrix mapped to how your actual buyers phrase constraints, integrations, and budgets. Next, we inspect server logs for GPTBot and OAI-SearchBot hits, deploy valid JSON-LD graphs and llms.txt manifests, rewrite product comparison pages with extractable tables, and run targeted digital PR on sources LLMs actually cite.",
    deliverables: [
      {
        title: "Commercial prompt fan-out matrix",
        detail: "150–300 verified buyer prompts across ChatGPT Search, Perplexity, Claude, and Google AI Overviews, tracked weekly for citation share and sentiment.",
      },
      {
        title: "Bot crawlability and llms.txt architecture",
        detail: "Server-side rendering fixes, clean robots.txt rules for OAI-SearchBot, machine-readable llms.txt index, and log-level bot telemetry.",
      },
      {
        title: "Entity consolidation and JSON-LD @graph",
        detail: "Organization, Product, FAQPage, and Person markup synchronized strictly to visible page copy so retrieval engines resolve your brand unambiguously.",
      },
      {
        title: "Citation-grade editorial & comparison pages",
        detail: "Human-researched guides, benchmark tables, pricing breakdowns, and head-to-head pages structured for clean RAG chunk extraction.",
      },
      {
        title: "Off-page consensus & review seeding",
        detail: "Earned mentions across trade publications, documentation hubs, analyst directories, and buyer communities that ground ChatGPT recommendations.",
      },
    ],
    stack: ["Next.js SSR", "Schema.org JSON-LD", "llms.txt", "OpenAI Search Telemetry", "Log Analytics", "Peec / Custom Prompt Evals"],
    outcomes: [
      { whole: "42", decimal: ".8", caption: "percent median lift in brand share-of-voice across commercial ChatGPT prompts at 90 days (benchmark model)" },
      { whole: "3", decimal: ".4", caption: "times higher demo conversion rate from AI-referred sessions compared to generic blog traffic" },
      { whole: "100", caption: "percent visibility into OAI-SearchBot and PerplexityBot crawl behavior from week two" },
    ],
    faqs: [
      {
        question: "Can you guarantee a #1 recommendation in ChatGPT?",
        answer:
          "No, and you should walk away from any agency that promises one. ChatGPT responses vary by user memory, location, and live retrieval sampling. We measure probabilistic share-of-voice across repeated prompt runs and tie citation share directly to qualified pipeline.",
      },
      {
        question: "Does allowing OAI-SearchBot force us to let OpenAI train on our content?",
        answer:
          "No. OpenAI separates OAI-SearchBot (live search indexing and citations) from GPTBot (model training). We configure robots.txt cleanly so your legal team keeps full control over training permissions without vanishing from ChatGPT Search.",
      },
      {
        question: "How does GEO interact with our existing Google SEO program?",
        answer:
          "Clean technical HTML, unambiguous entity schema, original statistics, and earned third-party authority help both Google and generative answer engines. GEO adds prompt fan-out coverage, extractable answer formatting, and citation telemetry that traditional SEO retainers ignore.",
      },
    ],
    relatedWorkSlugs: ["meridian-cloud-geo", "harbor-health-citations"],
    relatedBlogSlugs: [
      "how-chatgpt-search-chooses-which-brands-to-cite",
      "geo-vs-traditional-seo-playbook-us-brands",
      "llms-txt-and-gptbot-technical-guide",
    ],
    seoKeywords: [
      "ChatGPT SEO agency USA",
      "Generative Engine Optimization agency",
      "GEO agency United States",
      "AI search visibility consulting",
    ],
  },
  {
    slug: "chatgpt-advertising",
    name: "ChatGPT Advertising",
    shortName: "ChatGPT Ads",
    serviceType: "Conversational Paid Acquisition",
    headline: "Acquire buyers inside live ChatGPT threads",
    summary:
      "We plan, test, and scale conversational ad placements inside OpenAI's ad inventory using troubleshooting-matched creative and strict incrementality measurement.",
    audience: "Growth-stage US consumer brands and B2B software teams watching Meta and Google search CPCs climb faster than LTV.",
    startingPrice: "$5,500 / month + direct media",
    typicalTimeline: "Campaign architecture live in 14 days",
    heroImage: "workCommerceStill",
    problemStatement:
      "Porting five-word Google Ads headlines into conversational AI placements burns budget fast. Inside ChatGPT, users arrive mid-problem with nuanced constraints, generic promotional banners break trust and attract curiosity clicks that never convert.",
    engineeringApproach:
      "We map mid-funnel troubleshooting threads to intent clusters, write conversational ad hooks that answer the user's exact constraint, pair each cluster with a dedicated fast-loading comparison landing page, and run holdout lift tests so you see real incremental CAC.",
    deliverables: [
      {
        title: "Conversational intent & prompt taxonomy",
        detail: "Structured mapping of problem-aware and vendor-comparing prompts separated from low-intent research queries.",
      },
      {
        title: "Thread-native creative architecture",
        detail: "Plain-spoken offers, specification highlights, and side-by-side proof matched to the buyer's exact stage in the conversation.",
      },
      {
        title: "Friction-free conversion landing pages",
        detail: "Sub-second Next.js pages continuing the thread's exact question with clear pricing, integrations, and instant booking or checkout.",
      },
      {
        title: "Multi-channel budget split & holdout testing",
        detail: "Disciplined 15–20% test allocations alongside Meta and Google Search with server-side attribution and weekly CAC reconciliation.",
      },
    ],
    stack: ["OpenAI Ad Placements", "Server-Side Conversion API", "Next.js Landing Pages", "GA4 & CRM Attribution", "Holdout Lift Analysis"],
    outcomes: [
      { whole: "28", decimal: ".5", caption: "percent lower blended cost per qualified lead on conversational mid-funnel clusters (modeled benchmark)" },
      { whole: "14", caption: "calendar days from initial account audit and landing-page build to first live placement" },
      { whole: "100", caption: "percent transparent ad spend billed directly on your own payment method with zero hidden markup" },
    ],
    faqs: [
      {
        question: "How much monthly ad spend do we need before testing ChatGPT Ads?",
        answer:
          "We recommend starting with $10,000 to $25,000 per month in dedicated test spend (usually reallocated from your least efficient 15% of non-brand search or paid social) so statistical significance arrives inside 45 days.",
      },
      {
        question: "Do you take a percentage cut of media spend?",
        answer:
          "No. We charge a flat monthly engineering and strategy retainer up to agreed spend bands. You pay the ad platform directly so our incentives stay tied to net contribution margin, not inflated spend.",
      },
      {
        question: "How do you prove ChatGPT Ads aren't cannibalizing organic traffic?",
        answer:
          "We pair UTM and referrer instrumentation with matched-market or prompt-cluster holdouts and CRM self-reported attribution so you see incremental pipeline rather than platform-claimed view-through numbers.",
      },
    ],
    relatedWorkSlugs: ["kestrel-commerce-chatgpt-ads", "meridian-cloud-geo"],
    relatedBlogSlugs: [
      "chatgpt-advertising-early-economics-and-creative",
      "prompt-fan-out-research-framework",
    ],
    seoKeywords: [
      "ChatGPT advertising agency USA",
      "OpenAI ads agency",
      "conversational search ads management",
    ],
  },
  {
    slug: "custom-gpt-development",
    name: "Custom GPTs & Enterprise RAG",
    shortName: "Custom GPTs",
    serviceType: "Enterprise AI Software Engineering",
    headline: "Private GPT systems grounded in your data",
    summary:
      "We engineer production Custom GPTs, Business Agents, and hybrid RAG architectures backed by OpenAI Zero Data Retention agreements and measurable accuracy evals.",
    audience: "US legal, financial, SaaS, and operations teams that need cited, auditable internal assistants or customer-facing OpenAI Business Agents.",
    startingPrice: "$18,000 fixed pilot",
    typicalTimeline: "Production pilot shipped in 3–5 weeks",
    heroImage: "workEnterpriseBoardroom",
    problemStatement:
      "Uploading fifty PDFs into a default Custom GPT creates a polite demo that hallucinates clauses in week two. Enterprise deployments fail without document-level access control, deterministic citation links, hybrid search ranking, and automated regression tests.",
    engineeringApproach:
      "Our Austin and New York engineers build typed ingestion pipelines, hybrid dense-plus-lexical retrieval with reranking, role-based access filtering before prompt assembly, OpenAI Responses API structured outputs, and golden-set evaluation suites that block any prompt change that degrades citation accuracy.",
    deliverables: [
      {
        title: "Zero Data Retention & security architecture",
        detail: "Direct OpenAI Enterprise / ZDR API setup, PII redaction middleware, RBAC document filtering, and audit logging ready for SOC 2 or HIPAA review.",
      },
      {
        title: "Hybrid RAG ingestion & chunking pipeline",
        detail: "Structure-aware parsing for PDFs, tables, Confluence, Notion, SharePoint, and Postgres with semantic + BM25 retrieval and inline source citations.",
      },
      {
        title: "Evaluation harness & hallucination guardrails",
        detail: "100+ real domain test cases scored automatically on groundedness, refusal behavior, latency, and token cost before production cutover.",
      },
      {
        title: "Full source code & team handoff",
        detail: "Clean TypeScript or Python repository deployed inside your own AWS, GCP, or Azure VPC with zero vendor lock-in.",
      },
    ],
    stack: ["OpenAI Responses API", "TypeScript / Python", "pgvector / Qdrant", "Next.js", "OpenTelemetry Evals", "AWS / Azure VPC"],
    outcomes: [
      { whole: "98", decimal: ".4", caption: "percent verified source-citation groundedness across golden evaluation suites prior to launch" },
      { whole: "4", caption: "weeks median from kickoff architecture review to secure internal pilot in your VPC" },
      { whole: "0", caption: "training retention on proprietary client prompts under OpenAI API Zero Data Retention terms" },
    ],
    faqs: [
      {
        question: "Do we need fine-tuning, or is RAG enough?",
        answer:
          "Over 85% of enterprise knowledge problems belong on hybrid RAG, not fine-tuning. RAG keeps facts current the minute a document changes and lets the model cite exact page numbers. We only recommend fine-tuning for strict tone, narrow classification, or ultra-low-latency structured extraction.",
      },
      {
        question: "Who owns the code and OpenAI API keys?",
        answer:
          "You own 100% of the repository, prompt templates, evaluation datasets, and cloud infrastructure. API keys live inside your own OpenAI organization so token invoices go directly to you with zero agency markup.",
      },
      {
        question: "How do you keep employees from seeing restricted documents through the bot?",
        answer:
          "We enforce permission filtering inside the retrieval query layer using your existing SSO identity provider before any chunk ever reaches the LLM context window.",
      },
    ],
    relatedWorkSlugs: ["alderson-legal-rag", "meridian-cloud-geo"],
    relatedBlogSlugs: [
      "rag-vs-fine-tuning-enterprise-openai-guide",
      "zero-data-retention-openai-enterprise-security",
    ],
    seoKeywords: [
      "Custom GPT agency USA",
      "Enterprise RAG development OpenAI",
      "OpenAI integration partner US",
    ],
  },
  {
    slug: "ai-workflow-automation",
    name: "Agentic Workflow Automation",
    shortName: "Automation",
    serviceType: "AI Process & Agent Engineering",
    headline: "Bounded OpenAI agents that actually finish work",
    summary:
      "We replace brittle manual queues (support triage, RFP drafting, lead enrichment, and invoice reconciliation) with observable OpenAI agent workflows and human approval gates.",
    audience: "Operations, RevOps, and customer support leaders drowning in repetitive multi-tool handoffs across Salesforce, Zendesk, HubSpot, Slack, and ERP systems.",
    startingPrice: "$15,000 per workflow",
    typicalTimeline: "First automated queue live in 3 weeks",
    heroImage: "heroStudioTable",
    problemStatement:
      "Autonomous agents left unsupervised across production CRMs create silent data corruption and customer apologies. Meanwhile, fragile no-code chains snap the first time an upstream API changes a field or a customer writes an edge-case request.",
    engineeringApproach:
      "We design deterministic state machines where OpenAI handles judgment, extraction, and drafting while strict TypeScript schemas validate every tool call. High-risk actions route to one-click Slack approval queues with full confidence telemetry and rollback logs.",
    deliverables: [
      {
        title: "Workflow time-motion & ROI blueprint",
        detail: "Exact measurement of weekly team hours, exception rates, and unit token economics before a single line of integration code is written.",
      },
      {
        title: "Typed OpenAI agent & tool-calling runtime",
        detail: "Zod-validated structured tool outputs, idempotent retries, rate-limit protection, and deterministic fallbacks on low-confidence responses.",
      },
      {
        title: "Human-in-the-loop review interface",
        detail: "Clean Slack or internal web queue letting staff approve, edit, or reject edge-case outputs in seconds while feeding edits back into eval sets.",
      },
      {
        title: "Cost & latency observability dashboard",
        detail: "Live per-workflow token spend, completion latency, escalation rate, and weekly hours recovered.",
      },
    ],
    stack: ["OpenAI Agents SDK", "TypeScript / Bun", "Zod Structured Outputs", "Temporal / Queues", "Salesforce / HubSpot / Zendesk APIs"],
    outcomes: [
      { whole: "64", caption: "percent average reduction in first-response handling time across tiered support and intake queues" },
      { whole: "9", decimal: ".5", caption: "weeks typical payback window from fixed build cost to recovered senior staff hours" },
      { whole: "100", caption: "percent audit trail on every external API mutation triggered by an agent" },
    ],
    faqs: [
      {
        question: "Do you build on Zapier/Make or custom TypeScript?",
        answer:
          "For quick internal prototypes we sometimes pair with existing webhook tools, but for revenue-critical or customer-facing workflows we ship version-controlled TypeScript services with automated tests, retries, and predictable cloud hosting costs.",
      },
      {
        question: "What happens when OpenAI ships a new model or deprecates an endpoint?",
        answer:
          "Every workflow ships with an isolated model adapter and a golden evaluation script. Switching models takes a one-line config update validated automatically against your regression suite.",
      },
    ],
    relatedWorkSlugs: ["alderson-legal-rag", "kestrel-commerce-chatgpt-ads"],
    relatedBlogSlugs: [
      "zero-data-retention-openai-enterprise-security",
      "how-to-evaluate-chatgpt-agency-usa",
    ],
    seoKeywords: [
      "AI workflow automation agency USA",
      "OpenAI agent development",
      "ChatGPT business automation consulting",
    ],
  },
  {
    slug: "ai-visibility-audit",
    name: "AI Visibility & Readiness Audit",
    shortName: "AI Audit",
    serviceType: "Technical GEO & AI Readiness Audit",
    headline: "See exactly what ChatGPT says about you",
    summary:
      "A two-week fixed-fee diagnostic measuring your live brand share-of-voice across ChatGPT, Perplexity, and Claude, paired with a prioritized technical and engineering roadmap.",
    audience: "CMOs, VPs of Marketing, and CTOs who want hard baseline data and a concrete 90-day plan before committing to an ongoing agency retainer.",
    startingPrice: "$4,500 fixed fee",
    typicalTimeline: "Delivered in 10 business days",
    heroImage: "blogDesk",
    problemStatement:
      "Most leadership teams only discover an AI visibility gap when a prospect mentions in a sales call that ChatGPT recommended three competitors instead. Without repeatable baseline tests and crawler log evidence, internal teams argue over anecdotes instead of fixing root causes.",
    engineeringApproach:
      "We execute 100 commercial buyer prompts across four answer engines, audit your site's server rendering, schema validity, robots.txt crawler access, and llms.txt readiness, benchmark your top four US competitors, and deliver an executive board deck plus an engineering ticket backlog.",
    deliverables: [
      {
        title: "100-prompt live citation & sentiment baseline",
        detail: "Full transcript matrix showing where you appear, which competitors win, what third-party URLs the model cited, and where inaccuracies exist.",
      },
      {
        title: "Technical AI crawler & schema inspection",
        detail: "Line-by-line review of robots.txt, SSR HTML output, JSON-LD entities, canonical hygiene, and draft llms.txt specification.",
      },
      {
        title: "Competitor consensus & gap teardown",
        detail: "Exact breakdown of which review platforms, editorial lists, and documentation pages feed competitor citations.",
      },
      {
        title: "90-day prioritized execution roadmap",
        detail: "Ranked backlog by impact and engineering effort, yours to run in-house or hand to our team (audit fee credited toward a sprint).",
      },
    ],
    stack: ["Multi-Engine Prompt Runner", "Crawler Log Parser", "Schema Validator", "Entity Graph Mapper"],
    outcomes: [
      { whole: "10", caption: "business days from domain kickoff to executive readout and prioritized ticket backlog" },
      { whole: "100", caption: "commercial buyer prompts tested across ChatGPT Search, Perplexity, Claude, and AI Overviews" },
      { whole: "100", caption: "percent of the audit fee credited if you move into a 90-day implementation sprint within 30 days" },
    ],
    faqs: [
      {
        question: "Can our internal engineering and SEO team execute the audit without hiring you on retainer?",
        answer:
          "Yes. Every ticket is written in plain engineering specs (exact JSON-LD graphs, robots.txt patches, content briefs, and prompt evaluation sheets) so your internal team can ship it independently.",
      },
      {
        question: "How much of our team's time does the 10-day audit require?",
        answer:
          "One 45-minute kickoff call with marketing and engineering leads, read-only access to Search Console and server logs if available, and a 60-minute readout session at day ten.",
      },
    ],
    relatedWorkSlugs: ["harbor-health-citations", "meridian-cloud-geo"],
    relatedBlogSlugs: [
      "how-chatgpt-search-chooses-which-brands-to-cite",
      "how-to-evaluate-chatgpt-agency-usa",
      "llms-txt-and-gptbot-technical-guide",
    ],
    seoKeywords: [
      "ChatGPT visibility audit",
      "AI search audit USA",
      "llms.txt technical audit",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return services.find((service) => service.slug === slug);
}
