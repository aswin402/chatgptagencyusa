import type { MediaAssetKey } from "./media";

export interface MastheadCell {
  id: string;
  type: "image" | "color";
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
  imageKey?: MediaAssetKey;
  tone?: "accent" | "ink" | "surface";
  label?: string;
}

export const homepageContent = {
  seo: {
    title: "US ChatGPT SEO, OpenAI Ads & Enterprise GPT Agency",
    description:
      "ChatGPT Agency USA engineers measurable brand citations across ChatGPT Search, Perplexity, and Claude, alongside ChatGPT Ads and zero-data-retention custom GPT systems.",
    keywords: [
      "ChatGPT agency USA",
      "ChatGPT SEO agency",
      "Generative Engine Optimization agency USA",
      "OpenAI consulting agency",
      "ChatGPT advertising agency",
      "Custom GPT development USA",
    ],
  },
  hero: {
    // Strictly <= 2 lines across every viewport (desktop, tablet, phone)
    headlineLine1: "Be the brand",
    headlineLine2: "ChatGPT cites.",
    standfirst:
      "US search architects and OpenAI engineers in Austin and New York helping B2B and commerce teams win AI citations and ship private GPT systems.",
    primaryCta: "Book an audit",
    secondaryCta: "Test your readiness",
    mastheadCells: [
      { id: "m1", type: "image", colSpan: 2, rowSpan: 1, imageKey: "heroFacade" },
      { id: "m2", type: "color", colSpan: 1, rowSpan: 2, tone: "accent" },
      { id: "m3", type: "image", colSpan: 1, rowSpan: 1, imageKey: "heroStudioTable" },
      { id: "m4", type: "image", colSpan: 2, rowSpan: 1, imageKey: "heroStrategyRoom" },
      { id: "m5", type: "color", colSpan: 1, rowSpan: 1, tone: "ink" },
      { id: "m6", type: "image", colSpan: 1, rowSpan: 1, imageKey: "heroAtrium" },
      { id: "m7", type: "color", colSpan: 1, rowSpan: 1, tone: "surface" },
      { id: "m8", type: "color", colSpan: 2, rowSpan: 1, tone: "ink" },
    ] satisfies MastheadCell[],
  },
  intro: {
    heading: "Why search changed",
    statement:
      "Enterprise buyers no longer open twelve tabs to build a vendor shortlist. They paste their stack, compliance ceiling, and budget into ChatGPT, then book demos with the three names cited.",
    body:
      "We engineer server-rendered crawlability, valid JSON-LD graphs, third-party review consensus, conversational ChatGPT Ads, and private Zero Data Retention RAG systems that turn AI search visibility into measurable US pipeline.",
    imageKey: "heroStudioTable" as MediaAssetKey,
    sideNote:
      "Every engagement runs onshore from Austin and New York. No offshore handoffs, no token markups, and no fabricated ranking guarantees.",
    shifts: [
      {
        stage: "Discovery",
        before: "Short keywords on a ten-link results page",
        after: "Multi-sentence buyer prompts specifying budget, stack, and US compliance",
      },
      {
        stage: "Evaluation",
        before: "Clicking five vendor blogs to compare features",
        after: "One synthesized ChatGPT shortlist backed by third-party review consensus",
      },
      {
        stage: "Infrastructure",
        before: "Client-side React marketing pages built only for Googlebot",
        after: "Server-rendered spec tables, OAI-SearchBot access, JSON-LD graphs, and /llms.txt",
      },
    ],
    studyLinkLabel: "Read our 2026 ChatGPT Search citation field study",
    studyLinkHref: "/blog/how-chatgpt-search-chooses-which-brands-to-cite",
  },
  showcase: {
    heading: "Search then and now",
    paragraph:
      "Traditional SEO competed for ten blue links on a results page where position four still captured steady clicks. In ChatGPT Search and Perplexity, retrieval collapses dozens of competing vendors into one synthesized shortlist, usually three cited names and zero runner-up traffic.",
    leftCaption: "Legacy search results",
    leftSpecimen: "10",
    rightCaption: "Synthesized AI answer",
    rightSpecimen: "1",
  },
  parallaxScene: {
    heading: "Built for live retrieval",
    caption:
      "From server-rendered HTML and OAI-SearchBot access to VPC-isolated Zero Data Retention RAG.",
    imageKey: "parallaxCorridor" as MediaAssetKey,
  },
  process: {
    heading: "How an engagement runs",
    stages: [
      {
        line: "First we audit the prompts.",
        detail:
          "We run 100 real commercial queries across ChatGPT, Perplexity, and Claude and pull server logs for OAI-SearchBot.",
      },
      {
        line: "Then we fix retrieval.",
        detail:
          "We repair crawl blocks, deploy JSON-LD graphs and llms.txt, and rewrite comparison pages for clean passage extraction.",
      },
      {
        line: "Next we ship systems.",
        detail:
          "Depending on scope, we launch conversational ChatGPT Ads, third-party consensus PR, or private zero-retention RAG tools.",
      },
      {
        line: "You track live pipeline.",
        detail:
          "Weekly share-of-voice telemetry ties every citation and workflow back to qualified demos, lower CAC, or recovered staff hours.",
        accent: true,
      },
    ],
  },
  stats: {
    headingLine1: "Measured across",
    headingLine2: "US engagements",
    footnote:
      "Figures represent documented benchmark targets and modeled client blueprints across our Austin and New York practice areas.",
    rows: [
      {
        whole: "42",
        decimal: ".8",
        caption: "percent median share-of-voice gain across commercial ChatGPT prompts at 90 days",
      },
      {
        whole: "98",
        decimal: ".4",
        caption: "percent verified source-citation groundedness required before enterprise RAG launch",
      },
      {
        whole: "14",
        caption: "days from kickoff audit to live conversational ChatGPT Ads campaign architecture",
      },
      {
        whole: "0",
        caption: "bytes of client prompt data retained for OpenAI model training under ZDR setups",
      },
      {
        whole: "100",
        caption: "percent onshore senior engineering and search leadership in Austin and New York",
      },
    ],
  },
  faqs: {
    heading: "Common questions",
    items: [
      {
        question: "What makes ChatGPT Agency USA different from a traditional SEO firm?",
        answer:
          "Traditional agencies optimize static keyword lists for ten blue links and rarely touch backend engineering. We combine prompt fan-out research, bot log telemetry, Next.js schema architecture, and production OpenAI engineering under one US roof.",
      },
      {
        question: "Can you guarantee a #1 ranking inside ChatGPT?",
        answer:
          "No legitimate agency can. Generative answers are probabilistic and vary by user context. We track repeatable share-of-voice across 150–300 buyer prompts weekly and tie lift directly to CRM-attributed demos and revenue.",
      },
      {
        question: "Will opening access for ChatGPT Search expose our content to model training?",
        answer:
          "No. OpenAI separates OAI-SearchBot (live search citations) from GPTBot (training). We configure your robots.txt and CDN rules cleanly so legal keeps strict training opt-out while commercial pages remain fully citable.",
      },
      {
        question: "Who owns our custom GPT code, prompt evals, and OpenAI API keys?",
        answer:
          "You do, 100%. Every repository, evaluation dataset, and cloud deployment runs inside your own GitHub and AWS, GCP, or Azure organization, with OpenAI API usage billed directly to you at zero agency markup.",
      },
      {
        question: "How fast can we see baseline visibility numbers?",
        answer:
          "Our standalone Visibility Audit delivers a 100-prompt citation baseline across four answer engines, a crawler log audit, and a prioritized 90-day backlog in ten business days.",
      },
      {
        question: "Do you work outside the United States?",
        answer:
          "Our core team works out of Austin and New York serving US-headquartered companies and international brands actively competing for North American enterprise and consumer demand.",
      },
    ],
  },
  cta: {
    stripImages: ["ctaTower", "ctaHallway", "blogDesk"] as MediaAssetKey[],
    statementBefore: "Want hard numbers on what ChatGPT tells your buyers right now? ",
    linkPhrase: "Request a ten-day visibility audit",
    statementAfter: " and we will send back a verified prompt transcript and engineering backlog.",
    subline1: "Claire Callahan reviews every inquiry personally within one US business day.",
    subline2: "Austin & New York · hello@chatgptagencyusa.com",
    portraitKey: "partnerPortrait" as MediaAssetKey,
  },
};
