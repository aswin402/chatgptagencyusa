export interface GlossaryTerm {
  slug: string;
  term: string;
  acronym?: string;
  category: "AI Search & GEO" | "Crawlers & Schema" | "OpenAI Engineering" | "ChatGPT Ads";
  definition: string;
  whyItMatters: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "generative-engine-optimization",
    term: "Generative Engine Optimization",
    acronym: "GEO",
    category: "AI Search & GEO",
    definition:
      "The practice of structuring technical web infrastructure, entity markup, original editorial content, and third-party brand mentions so AI answer engines (ChatGPT Search, Perplexity, Claude, Gemini) cite and recommend your company.",
    whyItMatters:
      "Traditional SEO optimizes for ten blue links; GEO optimizes for inclusion inside the single synthesized answer buyers increasingly trust before visiting any website.",
    relatedHref: "/services/chatgpt-seo-geo",
    relatedLabel: "ChatGPT SEO & GEO service",
  },
  {
    slug: "answer-engine-optimization",
    term: "Answer Engine Optimization",
    acronym: "AEO",
    category: "AI Search & GEO",
    definition:
      "A closely related discipline to GEO focused on formatting direct, unambiguous answers (definitions, comparison tables, FAQ blocks, and statistics) so conversational models can extract and quote them cleanly.",
    whyItMatters:
      "Answer engines favor passages that state concrete facts in the opening two sentences instead of burying answers under 900 words of filler.",
    relatedHref: "/blog/geo-vs-traditional-seo-playbook-us-brands",
    relatedLabel: "Read GEO vs. SEO guide",
  },
  {
    slug: "prompt-fan-out",
    term: "Prompt Fan-Out",
    category: "AI Search & GEO",
    definition:
      "The set of synthetic sub-queries an AI search system generates behind the scenes from a single user prompt to gather pricing, reviews, comparisons, and compliance specs before composing its final answer.",
    whyItMatters:
      "A buyer asking one question in ChatGPT may trigger six hidden searches. Covering those sub-queries explicitly is how smaller brands beat giant incumbents.",
    relatedHref: "/blog/prompt-fan-out-research-framework",
    relatedLabel: "Prompt Fan-Out framework",
  },
  {
    slug: "oai-searchbot",
    term: "OAI-SearchBot",
    category: "Crawlers & Schema",
    definition:
      "OpenAI's dedicated web crawler responsible for indexing pages to surface links, product facts, and citations inside ChatGPT Search. It is distinct from OpenAI's training crawler (GPTBot).",
    whyItMatters:
      "Blocking OAI-SearchBot in robots.txt or behind strict Cloudflare bot rules removes your live site from ChatGPT Search citations even if your Google rankings stay strong.",
    relatedHref: "/blog/llms-txt-and-gptbot-technical-guide",
    relatedLabel: "Read crawler configuration guide",
  },
  {
    slug: "gptbot",
    term: "GPTBot",
    category: "Crawlers & Schema",
    definition:
      "OpenAI's web crawler used to collect public web text that may be used to train future foundation models. Publishers can allow or disallow GPTBot independently of OAI-SearchBot.",
    whyItMatters:
      "Knowing the difference between GPTBot and OAI-SearchBot lets legal teams opt out of model training without accidentally blinding ChatGPT Search to their pricing and product pages.",
    relatedHref: "/blog/llms-txt-and-gptbot-technical-guide",
    relatedLabel: "Crawler policy breakdown",
  },
  {
    slug: "llms-txt",
    term: "llms.txt",
    category: "Crawlers & Schema",
    definition:
      "A plain-markdown manifest hosted at /llms.txt on your root domain that presents a curated, noise-free map of your canonical documentation, pricing, services, and research pages for AI systems and coding agents.",
    whyItMatters:
      "While not a magic ranking switch, llms.txt removes navigation chrome and gives retrieval pipelines an authoritative map of your most important canonical pages.",
    relatedHref: "/llms.txt",
    relatedLabel: "Inspect our live /llms.txt",
  },
  {
    slug: "share-of-model",
    term: "Share of Model / Citation Share",
    acronym: "SOV",
    category: "AI Search & GEO",
    definition:
      "The percentage of repeated commercial buyer prompt runs in which an AI engine mentions, recommends, or links to your brand compared against named category competitors.",
    whyItMatters:
      "Because LLM outputs are probabilistic, a single manual screenshot proves nothing. Weekly multi-run share-of-model testing gives executives a reliable trendline.",
    relatedHref: "/services/ai-visibility-audit",
    relatedLabel: "AI Visibility Audit",
  },
  {
    slug: "entity-consolidation",
    term: "Entity Consolidation",
    category: "Crawlers & Schema",
    definition:
      "Aligning your organization's legal name, offices, products, pricing, leadership credentials, and sameAs links across your site's JSON-LD graph and authoritative third-party databases.",
    whyItMatters:
      "Ambiguous or contradictory brand facts across G2, LinkedIn, press releases, and your own site reduce model confidence and cause wrong recommendations.",
  },
  {
    slug: "third-party-consensus",
    term: "Third-Party Consensus",
    category: "AI Search & GEO",
    definition:
      "Corroboration of your brand's claims across independent external sources (trade press, analyst directories, software review sites, developer forums, and partner ecosystems) that LLMs weight heavily during synthesis.",
    whyItMatters:
      "Self-authored marketing copy rarely persuades an answer engine on its own. Models trust claims echoed consistently across independent domains.",
    relatedHref: "/blog/how-chatgpt-search-chooses-which-brands-to-cite",
    relatedLabel: "Read our 2026 citation study",
  },
  {
    slug: "retrieval-augmented-generation",
    term: "Retrieval-Augmented Generation",
    acronym: "RAG",
    category: "OpenAI Engineering",
    definition:
      "An architecture that fetches relevant, permission-checked passages from your private documents or live databases at query time and injects them into the LLM prompt so answers stay current and citable.",
    whyItMatters:
      "RAG solves 85%+ of enterprise knowledge tasks faster, cheaper, and with far fewer hallucinations than custom model fine-tuning.",
    relatedHref: "/blog/rag-vs-fine-tuning-enterprise-openai-guide",
    relatedLabel: "RAG vs. Fine-Tuning math",
  },
  {
    slug: "hybrid-retrieval",
    term: "Hybrid Retrieval (Vector + BM25)",
    category: "OpenAI Engineering",
    definition:
      "Combining dense semantic vector search with traditional lexical keyword matching (BM25) and cross-encoder reranking before handing passages to an LLM.",
    whyItMatters:
      "Pure vector search routinely misses exact SKU numbers, legal statute codes, and acronyms. Hybrid retrieval catches both conceptual intent and exact identifiers.",
    relatedHref: "/services/custom-gpt-development",
    relatedLabel: "Custom GPT & RAG service",
  },
  {
    slug: "zero-data-retention",
    term: "Zero Data Retention",
    acronym: "ZDR",
    category: "OpenAI Engineering",
    definition:
      "An enterprise API policy under which OpenAI does not log, store, or retain prompt inputs or model completions beyond the transient memory required to return the response.",
    whyItMatters:
      "Required by most US legal, healthcare, and financial security teams before allowing client or patient-adjacent workflows onto hosted foundation models.",
    relatedHref: "/blog/zero-data-retention-openai-enterprise-security",
    relatedLabel: "Read ZDR security checklist",
  },
  {
    slug: "golden-evaluation-suite",
    term: "Golden Evaluation Suite (Evals)",
    category: "OpenAI Engineering",
    definition:
      "A version-controlled test set of real domain questions paired with expert-verified reference answers and refusal cases used to score prompt, retrieval, or model updates automatically.",
    whyItMatters:
      "Without automated evals, a prompt tweak that fixes one edge case quietly breaks ten others in production.",
  },
  {
    slug: "openai-business-agent",
    term: "OpenAI Business Agent",
    category: "OpenAI Engineering",
    definition:
      "A verified, structured AI endpoint operated by a business inside or connected to ChatGPT that answers customer questions using live inventory, pricing, policy, and booking APIs.",
    whyItMatters:
      "Moves brands from passive web mentions to direct conversational transactions inside the user's active thread.",
  },
  {
    slug: "conversational-ad-cluster",
    term: "Conversational Ad Cluster",
    category: "ChatGPT Ads",
    definition:
      "A paid placement group organized around multi-turn buyer troubleshooting problems and constraint sets rather than short two-word legacy search keywords.",
    whyItMatters:
      "Matching ad copy to the exact constraint inside the chat thread drives substantially higher conversion rates than recycled Google Ads headlines.",
    relatedHref: "/services/chatgpt-advertising",
    relatedLabel: "ChatGPT Advertising service",
  },
  {
    slug: "incrementality-holdout",
    term: "Incrementality Holdout Test",
    category: "ChatGPT Ads",
    definition:
      "An experimental design withholding paid placements from a randomized subset of regions or prompt clusters to measure how many conversions would have happened organically without ad spend.",
    whyItMatters:
      "Separates genuine net-new revenue from ad platforms taking credit for branded customers who were already going to buy.",
  },
  {
    slug: "json-ld-graph",
    term: "JSON-LD @graph",
    category: "Crawlers & Schema",
    definition:
      "A linked structured-data payload connecting multiple Schema.org entities on one page (for example, Organization, Person author, BlogPosting, and FAQPage) through stable @id references.",
    whyItMatters:
      "Eliminates conflicting disconnected snippets and helps both Google and generative answer crawlers connect content directly to verified authors and brand entities.",
  },
  {
    slug: "human-in-the-loop",
    term: "Human-in-the-Loop Gate",
    acronym: "HITL",
    category: "OpenAI Engineering",
    definition:
      "An explicit approval checkpoint inside an agentic workflow where a qualified staff member reviews, edits, or approves high-impact actions before external emails, CRM updates, or payments execute.",
    whyItMatters:
      "Delivers 70–85% of the labor savings of full autonomy while keeping brand reputation and compliance risk near zero.",
    relatedHref: "/services/ai-workflow-automation",
    relatedLabel: "Workflow Automation service",
  },
  {
    slug: "structured-outputs",
    term: "Schema-Constrained Structured Outputs",
    category: "OpenAI Engineering",
    definition:
      "Constraining an OpenAI API response to conform strictly to a supplied JSON Schema / Zod contract so downstream code never crashes on malformed markdown or unexpected keys.",
    whyItMatters:
      "Turns probabilistic text generation into reliable software components suitable for CRM syncs, billing pipelines, and UI rendering.",
  },
  {
    slug: "citation-velocity",
    term: "Citation Velocity",
    category: "AI Search & GEO",
    definition:
      "The rate at which a brand gains or loses recommendation slots across tracked buyer prompts following technical crawl fixes, editorial releases, or competitor updates.",
    whyItMatters:
      "Tracks early momentum inside weeks 2–6 before quarterly pipeline reports finish closing.",
  },
];
