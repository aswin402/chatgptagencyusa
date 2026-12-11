export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface OfficeLocation {
  city: string;
  state: string;
  street: string;
  zip: string;
  timezone: string;
  phone: string;
}

export const siteConfig = {
  name: "ChatGPT Ads Agency USA",
  shortName: "ChatGPT Ads Agency",
  wordmark: "CHATGPT ADS AGENCY USA",
  domain: "chatgptadsagencyusa.com",
  url: "https://chatgptadsagencyusa.com",
  email: "hello@chatgptadsagencyusa.com",
  pressEmail: "research@chatgptadsagencyusa.com",
  foundedYear: 2024,
  tagline: "US ChatGPT Advertising, Context Hints & OpenAI Ads Agency",
  description:
    "Independent US ChatGPT advertising agency managing OpenAI Ads Manager campaigns, Context Hint targeting, shopping product feeds, Conversions API attribution, and organic GEO from Austin and New York.",
  primaryAction: {
    label: "Book an ads audit",
    href: "/contact",
  },
  secondaryAction: {
    label: "Run ads readiness grader",
    href: "/tools",
  },
  navPrimary: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Blog", href: "/blog" },
    { label: "Tools", href: "/tools" },
    { label: "Pricing", href: "/pricing" },
  ] satisfies NavItem[],
  navExtended: [
    { label: "Services", href: "/services", description: "OpenAI Ads Manager, Shopping Feeds, CAPI tracking, and landing pages." },
    { label: "Work", href: "/work", description: "Modeled US ROAS, blended CAC, and feed-scaling engagement blueprints." },
    { label: "Industries", href: "/industries", description: "ChatGPT Ads playbooks for D2C commerce, B2B SaaS, finance, and US services." },
    { label: "Blog", href: "/blog", description: "2026 OpenAI Ads benchmarks, Context Hint research, and CAPI guides." },
    { label: "Tools", href: "/tools", description: "Interactive ChatGPT Ads Readiness Grader and ROAS/CAC Modeler." },
    { label: "Pricing", href: "/pricing", description: "Fixed-fee ads audits and flat monthly retainers with 0% media markup." },
    { label: "Glossary", href: "/glossary", description: "Plain-English reference for OpenAI Ads Manager, Context Hints, and GEO." },
    { label: "About", href: "/about", description: "Onshore paid AI buyers and tracking engineers in Austin and New York." },
    { label: "Contact", href: "/contact", description: "Request a 10-day ChatGPT Ads audit or media scoping call." },
  ] satisfies NavItem[],
  offices: [
    {
      city: "Austin",
      state: "TX",
      street: "600 Congress Ave, Floor 14",
      zip: "78701",
      timezone: "CT",
      phone: "+1 (512) 555-0194",
    },
    {
      city: "New York",
      state: "NY",
      street: "228 Park Ave S, Suite 410",
      zip: "10003",
      timezone: "ET",
      phone: "+1 (212) 555-0148",
    },
  ] satisfies OfficeLocation[],
  footerColumns: [
    {
      heading: "Practice",
      links: [
        { label: "ChatGPT Ads Management", href: "/services/chatgpt-ads-management" },
        { label: "Shopping & Product Feeds", href: "/services/chatgpt-shopping-product-feeds" },
        { label: "Pixel, CAPI & Attribution", href: "/services/chatgpt-ads-tracking-attribution" },
        { label: "Thread Landing Pages", href: "/services/conversational-landing-pages" },
        { label: "Ads & GEO Readiness Audit", href: "/services/chatgpt-ads-geo-audit" },
      ],
    },
    {
      heading: "Research",
      links: [
        { label: "Field Studies & Blog", href: "/blog" },
        { label: "Case Blueprints", href: "/work" },
        { label: "Industries", href: "/industries" },
        { label: "ChatGPT Ads Glossary", href: "/glossary" },
        { label: "Ads Grader & ROAS Tool", href: "/tools" },
      ],
    },
    {
      heading: "Agency",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Pricing & Retainers", href: "/pricing" },
        { label: "Book an Ads Audit", href: "/contact" },
        { label: "llms.txt Manifest", href: "/llms.txt" },
        { label: "RSS Feed", href: "/rss.xml" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Sitemap", href: "/sitemap.xml" },
    { label: "llms.txt", href: "/llms.txt" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "X", href: "https://x.com" },
  ],
  crawlersAllowed: [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "ClaudeBot",
    "Claude-Web",
    "Googlebot",
    "Google-Extended",
  ],
  themePalette: {
    dominant60: {
      name: "Warm Parchment Ivory",
      bg: "#F0EEE6",
      surface: "#FAF9F5",
      manilla: "#F5E3C7",
      oatWarm: "#E3DACC",
    },
    secondary30: {
      name: "Slate Dark Ink",
      ink: "#141413",
      muted: "#5C5B56",
      stone: "#CCCBC8",
    },
    accent10: {
      name: "Terracotta Clay",
      accent: "#D97757",
      accentStrong: "#C6613F",
      accentInk: "#FAF9F5",
    },
  },
} as const;
