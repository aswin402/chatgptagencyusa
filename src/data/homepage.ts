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
    title: "US ChatGPT Advertising, Context Hints & OpenAI Ads Agency",
    description:
      "ChatGPT Ads Agency USA manages OpenAI Ads Manager campaigns, Context Hint targeting, shopping product feeds, Conversions API attribution, and organic GEO from Austin and New York.",
    keywords: [
      "ChatGPT ads agency USA",
      "ChatGPT advertising agency",
      "OpenAI Ads Manager agency",
      "ChatGPT shopping ads agency",
      "Context Hints advertising",
      "AI search advertising USA",
    ],
  },
  hero: {
    headlineLine1: "Turn ChatGPT answers",
    headlineLine2: "into US pipeline.",
    standfirst:
      "US paid AI media buyers and attribution engineers in Austin and New York scaling Sponsored Units, Context Hints, and shopping product feeds inside OpenAI Ads Manager.",
    primaryCta: "Book an ads audit",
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
    heading: "Why paid search shifted",
    statement:
      "US buyers no longer type three keywords and scan ten blue links. They explain their exact budget, use case, and constraints to ChatGPT, then act on the Sponsored Unit sitting directly beneath the answer.",
    body:
      "We replace legacy keyword lists with natural-language Context Hints, concentrate product feeds on your top 15–25 margin SKUs, wire OpenAI Pixel plus server-side Conversions API (CAPI) to your CRM, and pair paid placements with organic GEO.",
    imageKey: "heroStudioTable" as MediaAssetKey,
    sideNote:
      "Every account runs onshore from Austin and New York on a flat retainer. Zero media spend markup, direct client billing inside OpenAI Ads Manager, and verified holdout attribution.",
    shifts: [
      {
        stage: "Targeting",
        before: "Exact-match keyword lists and broad-match ad groups on Google",
        after: "Ad-group Context Hints describing buyer objections, stack fit, and prompt scenarios",
      },
      {
        stage: "Creative & Feeds",
        before: "Generic slogans and raw 10,000-SKU catalog dumps",
        after: "16–24 char benefit headlines, 32–48 char constraint copy, and top-25 SKU use-case feeds",
      },
      {
        stage: "Measurement",
        before: "Platform-claimed view-through clicks disconnected from revenue",
        after: "OpenAI Pixel + server-side CAPI, CRM offline conversions, and geo-holdout ROAS",
      },
    ],
    studyLinkLabel: "Read our 2026 OpenAI Ads Manager field guide",
    studyLinkHref: "/blog/openai-ads-manager-complete-guide-2026",
  },
  showcase: {
    heading: "Auctions then and now",
    paragraph:
      "Legacy Google Search packed ten organic links and four stacked text ads onto one crowded page, rewarding short keyword bids with ~6.4% impulse CTRs. Inside ChatGPT, a clean Sponsored Unit sits directly below one synthesized answer—lower ~0.91% native CTR, yet clickers arrive deep in the buying decision with constraints already resolved.",
    leftCaption: "Legacy search page",
    leftSpecimen: "10",
    rightCaption: "Sponsored unit below answer",
    rightSpecimen: "1",
  },
  parallaxScene: {
    heading: "Paid plus organic coverage",
    caption:
      "OpenAI firewalls ad delivery from organic answers—so we pair Sponsored Units on Free and Go tiers with OAI-SearchBot GEO citations across paid ChatGPT seats.",
    imageKey: "parallaxCorridor" as MediaAssetKey,
  },
  process: {
    heading: "How campaigns launch",
    stages: [
      {
        line: "First we map prompts.",
        detail:
          "We audit 100 real commercial buyer threads, policy exclusions, and competitor Sponsored Units before a dollar hits the auction.",
      },
      {
        line: "Then we wire tracking.",
        detail:
          "We deploy OpenAI Pixel, server-side Conversions API (CAPI), UTM taxonomy, and CRM offline conversion sync inside your account.",
      },
      {
        line: "Next we launch bids.",
        detail:
          "We structure Context Hint ad groups, top-25 SKU product feeds, 50/100-char native creative, and sub-second thread landing pages.",
      },
      {
        line: "You scale real ROAS.",
        detail:
          "Weekly second-price CPC/Target CPA pacing and matched-market holdouts tie every dollar to net new checkouts or qualified demos.",
        accent: true,
      },
    ],
  },
  stats: {
    headingLine1: "Measured US",
    headingLine2: "benchmarks",
    footnote:
      "Figures reflect published 2026 OpenAI Ads Manager specs, early US retail cohort data, and modeled engagement blueprints across our Austin and New York practice.",
    rows: [
      {
        whole: "4",
        decimal: ".8",
        caption: "x average blended ROAS across 90-day US Shopify product-feed cohorts concentrating spend on top 15–25 SKUs",
      },
      {
        whole: "14",
        caption: "days from initial audit and OpenAI Pixel / CAPI setup to live Context Hint ad groups",
      },
      {
        whole: "40",
        caption: "to 60 percent conversion lift when rewriting catalog descriptions for buyer use cases instead of raw store copy",
      },
      {
        whole: "0",
        caption: "percent agency markup on OpenAI Ads Manager spend—billed directly on your own corporate card",
      },
      {
        whole: "100",
        caption: "percent onshore US media buyers, feed engineers, and attribution leads in Austin and New York",
      },
    ],
  },
  faqs: {
    heading: "Common questions",
    items: [
      {
        question: "What makes ChatGPT Ads Agency USA different from a standard PPC agency?",
        answer:
          "Standard PPC shops copy-paste five-word Google Ads headlines and dump entire product catalogs into OpenAI Ads Manager. We build natural-language Context Hint clusters, rewrite top-margin SKU feeds for conversational matching, wire server-side Conversions API (CAPI), and run organic GEO alongside paid placements.",
      },
      {
        question: "Does buying ChatGPT Ads influence the organic AI answer?",
        answer:
          "No. OpenAI maintains a strict firewall between its ad stack and core LLM reasoning—buying a Sponsored Unit never buys an organic recommendation. That is why we pair paid ChatGPT Ads (reaching Free and Go tiers) with organic GEO (earning citations across Free, Plus, Pro, and Enterprise users).",
      },
      {
        question: "What are real ChatGPT Ads costs, minimums, and bidding models?",
        answer:
          "OpenAI Ads Manager runs a second-price auction supporting CPM ($25–$60 typical range), CPC / Target CPC ($3–$5 standard baseline; $8–$25+ in competitive B2B SaaS, finance, and legal), and Target CPA (billed via click models). Self-serve daily minimums start at $25/day in the US, though we recommend $5,000–$15,000/month in test media for clean statistical reads.",
      },
      {
        question: "Do you take a percentage cut of our OpenAI media spend?",
        answer:
          "Never. We work on transparent flat monthly retainers tied to agreed account tiers. Your OpenAI Ads Manager billing stays 100% on your own payment method so our recommendations stay aligned with net contribution margin rather than inflating spend.",
      },
      {
        question: "Which ChatGPT users see ads—and what topics are excluded?",
        answer:
          "Sponsored Units serve exclusively to logged-in adult users (18+) on ChatGPT Free and Go tiers. Paid tiers (Plus, Pro, Business, Enterprise, and Edu), minors under 18, temporary chats, and sensitive conversations such as personal health or politics remain strictly ad-free.",
      },
      {
        question: "How do you prove ChatGPT Ads drive incremental pipeline when CTR is lower than Google?",
        answer:
          "Native ChatGPT CTR averages around 0.91% versus ~6.4% on legacy search, because buyers read the answer first and click only when ready to evaluate. We combine OpenAI Pixel, server-side CAPI, CRM self-reported attribution, and geo or cluster holdout tests to measure true blended ROAS and incremental demos.",
      },
    ],
  },
  cta: {
    stripImages: ["ctaTower", "ctaHallway", "blogDesk"] as MediaAssetKey[],
    statementBefore: "Want a real media plan for OpenAI Ads Manager before spending a dollar? ",
    linkPhrase: "Request a ten-day ChatGPT Ads audit",
    statementAfter: " and we will deliver a Context Hint matrix, CAPI spec, and 90-day bid forecast.",
    subline1: "Claire Callahan reviews every domain and media brief personally within one US business day.",
    subline2: "Austin & New York · hello@chatgptadsagencyusa.com",
    portraitKey: "partnerPortrait" as MediaAssetKey,
  },
};
