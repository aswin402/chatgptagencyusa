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
    slug: "chatgpt-ads-management",
    name: "ChatGPT Ads Management",
    shortName: "Ads Management",
    serviceType: "OpenAI Ads Manager Execution",
    headline: "Scale profitable Sponsored Units in ChatGPT",
    summary:
      "End-to-end OpenAI Ads Manager strategy, Context Hint architecture, second-price CPC/CPM/Target CPA bidding, and native creative testing built specifically for conversational threads.",
    audience: "US B2B SaaS, D2C consumer brands, and national service companies looking to capture high-intent conversational demand before CPCs saturate.",
    startingPrice: "$4,500 / month + direct media",
    typicalTimeline: "First campaigns live in 14 days",
    heroImage: "workCommerceStill",
    problemStatement:
      "Porting short Google Ads keyword lists and promotional banners into OpenAI Ads Manager wastes test budget fast. Inside ChatGPT, ads match natural-language conversation context—and buyers ignore hollow slogans after an LLM just walked them through their exact constraints.",
    engineeringApproach:
      "We organize ad groups around verified buyer Context Hints (problems, integrations, price floors, and switching objections), write tight 16–24 character benefit headlines and 32–48 character constraint descriptions inside OpenAI's 50/100-character specs, and tune Target CPC and Target CPA bids against CRM-verified pipeline.",
    deliverables: [
      {
        title: "Context Hint taxonomy & ad-group architecture",
        detail: "Structured natural-language Context Hints separating commercial vendor comparisons and troubleshooting threads from low-intent research queries.",
      },
      {
        title: "Native Sponsored Unit creative testing",
        detail: "Iterative matrices of 16–24 char headlines (50 max), 32–48 char descriptions (100 max), and clean landscape/1:1 visual assets tailored to each prompt cluster.",
      },
      {
        title: "Second-price bid & budget governance",
        detail: "Disciplined pacing across CPM ($25–$60 reach), Target CPC ($3–$25+ by vertical), and Target CPA conversion campaigns with weekly margin checks.",
      },
      {
        title: "Policy eligibility & tier-split strategy",
        detail: "Clean navigation of Free/Go adult audience rules and topic exclusions, paired with organic GEO briefs to cover ad-free Plus, Pro, and Enterprise users.",
      },
    ],
    stack: ["OpenAI Ads Manager", "Context Hint Matrices", "Target CPC / Target CPA", "OpenAI Pixel & CAPI", "HubSpot / Salesforce Sync"],
    outcomes: [
      { whole: "14", caption: "days from initial audit and tracking setup to live Sponsored Unit delivery" },
      { whole: "31", caption: "percent modeled reduction in cost per qualified demo versus fatigued non-brand Google Search" },
      { whole: "0", caption: "percent media spend markup—your OpenAI Ads billing runs directly on your own corporate card" },
    ],
    faqs: [
      {
        question: "What monthly media budget should we allocate for a serious ChatGPT Ads test?",
        answer:
          "While OpenAI Ads Manager supports a $25/day US self-serve floor, we recommend $5,000 to $15,000/month in direct media (typically reallocated from your least efficient 15% of non-brand search or paid social) to gather statistically valid Target CPA data within 45 days.",
      },
      {
        question: "Can you run ChatGPT Ads alongside our existing Google and Meta agencies?",
        answer:
          "Yes. We run cleanly inside your OpenAI Ads Manager account and coordinate UTM taxonomy, GA4 channels, and multi-touch attribution (Triple Whale, Northbeam, or CRM) so your cross-channel reporting stays unified.",
      },
      {
        question: "How quickly do Context Hint changes impact ad matching?",
        answer:
          "Creative and Context Hint updates typically exit review and begin shifting delivery mix within 24 to 72 hours, letting us run structured two-week testing sprints.",
      },
    ],
    relatedWorkSlugs: ["meridian-cloud-chatgpt-ads", "veritas-fintech-paid-geo"],
    relatedBlogSlugs: [
      "openai-ads-manager-complete-guide-2026",
      "context-hints-vs-keywords-chatgpt-ads",
      "chatgpt-ad-creative-specs-and-copy-math",
    ],
    seoKeywords: [
      "ChatGPT ads management agency USA",
      "OpenAI Ads Manager agency",
      "ChatGPT Sponsored Units management",
      "Context Hints advertising agency",
    ],
  },
  {
    slug: "chatgpt-shopping-product-feeds",
    name: "ChatGPT Shopping & Product Feeds",
    shortName: "Shopping Feeds",
    serviceType: "Conversational Retail Catalog Engineering",
    headline: "Turn Shopify feeds into ChatGPT shopping ROAS",
    summary:
      "We concentrate spend on your top 15–25 high-margin SKUs and rewrite product feed attributes around real buyer use cases, sizing, and objections for ChatGPT Shopping placements.",
    audience: "US e-commerce and D2C Shopify brands scaling past $25k–$400k+/month seeking profitable customer acquisition outside rising Meta CPMs.",
    startingPrice: "$4,000 / month + direct media",
    typicalTimeline: "Optimized feed and campaigns live in 10 days",
    heroImage: "heroFacade",
    problemStatement:
      "Dumping an entire 10,000-SKU store feed into OpenAI Ads Manager starves the delivery algorithm of conversion signal and serves generic product titles that miss how shoppers describe their actual problem inside ChatGPT.",
    engineeringApproach:
      "Modeled on top-performing US retail cohorts (including Newegg's 3x–7x seasonal windows and Loop's 5.1x feed scaling), we isolate your top 15–25 margin SKUs, rewrite titles and descriptions with explicit use-case fit, durability, dimensions, and warranty proof, and run always-on plus promotional CPC layers.",
    deliverables: [
      {
        title: "Top 15–25 SKU margin concentration",
        detail: "Contribution-margin audit selecting the exact hero SKUs that generate fast learning signal without diluting daily spend.",
      },
      {
        title: "Use-case & objection feed rewriting",
        detail: "Custom supplemental feeds rewriting product copy around real prompt phrasing (e.g., flat-feet marathon gear, induction-safe stainless specs)—driving 40–60% conversion lift over raw feeds.",
      },
      {
        title: "Visual 1:1 & hero asset standardization",
        detail: "Clean high-contrast product visuals, verified pricing, live inventory sync, and clear CTA mapping from Shopify or Google Merchant Center exports.",
      },
      {
        title: "Always-on + seasonal promo bidding",
        detail: "Baseline evergreen product-feed campaigns paired with aggressive promotional CPC pushes during US retail peaks.",
      },
    ],
    stack: ["OpenAI Product Feeds", "Shopify Storefront API", "Supplemental Feed Rules", "OpenAI Pixel & CAPI", "Triple Whale / GA4"],
    outcomes: [
      { whole: "4", decimal: ".8", caption: "x average blended ROAS observed across 90-day US Shopify product-feed test cohorts" },
      { whole: "50", caption: "percent midpoint conversion lift from use-case feed rewriting vs. default store descriptions" },
      { whole: "10", caption: "calendar days from Shopify catalog audit to live concentrated SKU shopping delivery" },
    ],
    faqs: [
      {
        question: "Why not put our whole Shopify catalog into ChatGPT Shopping Ads?",
        answer:
          "Spreading $5k–$25k/month across thousands of SKUs prevents OpenAI's bidding models from gathering enough conversion events per item. Concentrating on your top 15–25 highest-margin, highest-review products accelerates learning and improves blended ROAS.",
      },
      {
        question: "Can we reuse our existing Google Merchant Center feed?",
        answer:
          "We can use it as the structural base for pricing, availability, and GTINs, then layer a ChatGPT-specific supplemental feed that rewrites descriptions around conversational buyer constraints rather than keyword-stuffed shopping titles.",
      },
    ],
    relatedWorkSlugs: ["kestrel-commerce-chatgpt-ads", "harbor-home-shopping-scale"],
    relatedBlogSlugs: [
      "chatgpt-shopping-product-feeds-playbook",
      "openai-ads-manager-complete-guide-2026",
    ],
    seoKeywords: [
      "ChatGPT shopping ads agency",
      "ChatGPT product feed optimization",
      "Shopify ChatGPT ads agency USA",
    ],
  },
  {
    slug: "chatgpt-ads-tracking-attribution",
    name: "OpenAI Pixel, CAPI & Attribution",
    shortName: "Pixel & CAPI",
    serviceType: "Ad Measurement & Incrementality Engineering",
    headline: "Prove incremental pipeline from every ChatGPT click",
    summary:
      "Server-side OpenAI Conversions API (CAPI), OpenAI Pixel implementation, HubSpot/Salesforce offline conversion feedback loops, and matched-market holdout testing.",
    audience: "Performance marketers, RevOps leaders, and CFOs who refuse to scale an emerging ad channel on unverified platform-reported clicks.",
    startingPrice: "$6,500 fixed setup",
    typicalTimeline: "Production tracking shipped in 14 days",
    heroImage: "workEnterpriseBoardroom",
    problemStatement:
      "Conversational buyers frequently click a Sponsored Unit during research on mobile, discuss it with their team, and return days later via direct or branded search. Without server-side CAPI, clean UTM parameters, and holdout testing, ChatGPT Ads look either wildly understated in GA4 or suspiciously inflated inside the ad console.",
    engineeringApproach:
      "Our Austin and New York engineers deploy deduplicated OpenAI Pixel plus server-side CAPI events (ViewContent, Lead, QualifiedDemo, Purchase), wire automated CRM stage feedback from HubSpot or Salesforce so Target CPA bids optimize toward qualified pipeline—not junk leads—and set up geo or prompt-cluster holdout splits.",
    deliverables: [
      {
        title: "OpenAI Pixel & server-side CAPI pipeline",
        detail: "Event-deduplicated browser + server tracking resistant to ad blockers and Safari ITP, passing hashed conversion match keys cleanly.",
      },
      {
        title: "CRM offline conversion loop (HubSpot / Salesforce)",
        detail: "Automated webhooks pushing SQL, Demo Held, and Closed-Won events back into OpenAI Ads Manager so automated Target CPA optimizes on real revenue.",
      },
      {
        title: "UTM hygiene & multi-touch reconciliation",
        detail: "Standardized campaign/ad-group/context-hint UTM naming reconciled weekly against GA4, Triple Whale, or your internal BI warehouse.",
      },
      {
        title: "Matched-market incrementality holdout design",
        detail: "45-day US geographic or cluster holdout protocol measuring true net-new lift above organic ChatGPT Search and branded Google traffic.",
      },
    ],
    stack: ["OpenAI Pixel", "OpenAI Conversions API (CAPI)", "Server-Side GTM / Edge Workers", "HubSpot & Salesforce APIs", "GA4 / BigQuery"],
    outcomes: [
      { whole: "99", decimal: ".2", caption: "percent verified server-side event match & deduplication integrity before scaling spend" },
      { whole: "14", caption: "days to deploy end-to-end Pixel, CAPI, UTM governance, and CRM offline conversion sync" },
      { whole: "100", caption: "percent client-owned tracking code and BigQuery / CRM attribution tables" },
    ],
    faqs: [
      {
        question: "Why do we need Conversions API (CAPI) if we already installed the OpenAI Pixel?",
        answer:
          "Browser pixels drop 15–30% of iOS and privacy-browser conversions and cannot report downstream B2B CRM milestones like Qualified Demo or Closed-Won. Server-side CAPI feeds complete, deduplicated revenue signals directly into OpenAI's bidding engine.",
      },
      {
        question: "Can we buy the CAPI & attribution build without a monthly media retainer?",
        answer:
          "Yes. Many in-house US growth teams hire us for the fixed-fee tracking and holdout architecture first, then manage day-to-day bids internally or bring us on later to scale creative and feeds.",
      },
    ],
    relatedWorkSlugs: ["meridian-cloud-chatgpt-ads", "kestrel-commerce-chatgpt-ads"],
    relatedBlogSlugs: [
      "openai-pixel-capi-incrementality-attribution",
      "how-to-vet-chatgpt-ads-agency-usa",
    ],
    seoKeywords: [
      "OpenAI Conversions API setup",
      "ChatGPT ads attribution agency",
      "OpenAI Pixel CAPI tracking",
    ],
  },
  {
    slug: "conversational-landing-pages",
    name: "Thread-Matched Landing Pages & CRO",
    shortName: "Landing Pages",
    serviceType: "Conversational Conversion Architecture",
    headline: "Landing pages built to continue the chat thread",
    summary:
      "Sub-second Next.js comparison and offer pages engineered to match the exact buyer constraint inside the ChatGPT thread—lifting click-to-lead and checkout rates.",
    audience: "US brands running ChatGPT Ads who see healthy engagement but lose buyers when clicks land on slow, generic homepages.",
    startingPrice: "$5,500 per sprint",
    typicalTimeline: "3 bespoke landing pages shipped in 14 days",
    heroImage: "heroStudioTable",
    problemStatement:
      "A buyer clicking out of a fast ChatGPT stream has already read an AI comparison of three alternatives. Sending that click to a 4-second corporate homepage with a vague slogan breaks message continuity and pushes bounce rates past 75%.",
    engineeringApproach:
      "We pair every major Context Hint cluster with a dedicated server-rendered landing page loading under 1.0s LCP. Above the fold, the page confirms the exact compatibility, pricing floor, warranty, or compliance spec the buyer just asked ChatGPT about, followed by a friction-free comparison table and one clear conversion path.",
    deliverables: [
      {
        title: "Message-matched above-the-fold proof",
        detail: "Headlines and spec strips echoing the exact buyer constraint from the Sponsored Unit—zero generic fluff.",
      },
      {
        title: "Sub-second Next.js edge templates",
        detail: "Static/SSR landing pages targeting sub-1.0s mobile LCP so clicks from the ChatGPT mobile app paint instantaneously.",
      },
      {
        title: "Side-by-side comparison & objection blocks",
        detail: "Honest matrices addressing integration fit, total cost, switching timelines, and third-party reviews where buyers actually hesitate.",
      },
      {
        title: "Built-in CAPI conversion events & A/B testing",
        detail: "Pre-wired OpenAI Pixel + CAPI event firing on form submit, demo booking, or Shopify checkout start.",
      },
    ],
    stack: ["Next.js App Router", "Tailwind CSS", "OpenAI Pixel + CAPI", "Shopify / Calendly / HubSpot Embeds", "Core Web Vitals <1s LCP"],
    outcomes: [
      { whole: "0", decimal: ".8", caption: "seconds target mobile Largest Contentful Paint for ChatGPT app click-throughs" },
      { whole: "2", decimal: ".4", caption: "x modeled conversion rate lift versus sending Sponsored Unit clicks to a generic homepage" },
      { whole: "14", caption: "days to design, code, instrument, and ship three cluster-matched landing pages" },
    ],
    faqs: [
      {
        question: "Do you build pages inside our existing Next.js, Webflow, or Shopify store?",
        answer:
          "Yes. We ship directly into your existing Next.js repo, Shopify theme, or dedicated edge subdomain so brand governance, analytics, and checkout carts stay seamless.",
      },
    ],
    relatedWorkSlugs: ["kestrel-commerce-chatgpt-ads", "meridian-cloud-chatgpt-ads"],
    relatedBlogSlugs: [
      "chatgpt-ad-creative-specs-and-copy-math",
      "context-hints-vs-keywords-chatgpt-ads",
    ],
    seoKeywords: [
      "ChatGPT ads landing pages",
      "conversational CRO agency",
      "AI search ad conversion optimization",
    ],
  },
  {
    slug: "chatgpt-ads-geo-audit",
    name: "ChatGPT Ads & GEO Readiness Audit",
    shortName: "Ads & GEO Audit",
    serviceType: "Paid + Organic AI Search Diagnostic",
    headline: "Audit both the ad auction and the organic answer",
    summary:
      "A ten-business-day fixed-fee blueprint mapping your 100 commercial prompts, Context Hint clusters, CPC/ROAS forecast, OpenAI policy eligibility, and organic GEO citation gaps.",
    audience: "CMOs, VPs of Growth, and Performance Directors who want hard unit-economics math and a launch-ready account structure before signing a monthly retainer.",
    startingPrice: "$3,500 fixed fee",
    typicalTimeline: "Delivered in 10 business days",
    heroImage: "blogDesk",
    problemStatement:
      "Launching into OpenAI Ads Manager blind—without verifying policy boundaries, estimating realistic vertical CPCs, checking whether organic ChatGPT answers already cite competitors, or validating CAPI readiness—burns the first 60 days of budget on preventable mistakes.",
    engineeringApproach:
      "We test 100 real commercial buyer prompts across ChatGPT Free and paid tiers, audit which competitors already win organic citations and Sponsored Units, classify your catalog or SaaS offer against OpenAI Ads policy rules, build your launch Context Hint matrix and 50/100-char creative pack, and check OAI-SearchBot crawl hygiene for organic GEO.",
    deliverables: [
      {
        title: "100-prompt commercial auction & citation baseline",
        detail: "Full readout showing where competitors appear organically, where Sponsored Units render, and which prompts carry high buying intent.",
      },
      {
        title: "Launch-ready Context Hint & creative pack",
        detail: "Structured ad groups, natural-language Context Hints, and compliant 16–24 char headline / 32–48 char copy drafts ready to load into Ads Manager.",
      },
      {
        title: "90-day CPC, CPM & ROAS financial model",
        detail: "Vertical-calibrated spend forecast separating media budget, target CPC bands, and break-even CAC.",
      },
      {
        title: "CAPI tracking + organic GEO technical backlog",
        detail: "Exact engineering specs for OpenAI Pixel, server-side CAPI, OAI-SearchBot robots.txt, JSON-LD, and top-25 SKU feed rewrites—100% yours to keep.",
      },
    ],
    stack: ["OpenAI Ads Manager Specs", "Multi-Tier Prompt Runner", "CAPI Event Spec", "Product Feed Scorer", "OAI-SearchBot Log Audit"],
    outcomes: [
      { whole: "10", caption: "business days from domain kickoff to executive readout, Context Hint matrix, and 90-day forecast" },
      { whole: "100", caption: "commercial buyer prompts audited across ChatGPT Free/Go ad surfaces and organic answers" },
      { whole: "100", caption: "percent of the $3,500 audit fee credited if you launch a monthly retainer within 30 days" },
    ],
    faqs: [
      {
        question: "Can our in-house paid search team execute the audit deliverables without retaining you?",
        answer:
          "Yes. Every Context Hint sheet, creative table, CAPI event spec, and SKU rewrite template is delivered in editable formats so your internal growth team can launch directly.",
      },
      {
        question: "Why audit organic GEO at the same time as ChatGPT Ads?",
        answer:
          "Paid ChatGPT users (Plus, Pro, Business, Enterprise) never see ads. Auditing both Sponsored Units and organic OAI-SearchBot citations ensures you capture Free/Go tiers with paid media while winning paid-seat buyers organically.",
      },
    ],
    relatedWorkSlugs: ["veritas-fintech-paid-geo", "harbor-home-shopping-scale"],
    relatedBlogSlugs: [
      "paid-ads-vs-organic-geo-chatgpt-budget-split",
      "chatgpt-ads-policy-compliance-sensitive-verticals",
      "how-to-vet-chatgpt-ads-agency-usa",
    ],
    seoKeywords: [
      "ChatGPT ads audit",
      "OpenAI Ads Manager readiness audit",
      "ChatGPT ads and GEO strategy USA",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return services.find((service) => service.slug === slug);
}
