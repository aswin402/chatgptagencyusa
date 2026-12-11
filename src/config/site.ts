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
  name: "ChatGPT Agency USA",
  shortName: "ChatGPT Agency",
  wordmark: "CHATGPT AGENCY USA",
  domain: "chatgptagencyusa.com",
  url: "https://chatgptagencyusa.com",
  email: "hello@chatgptagencyusa.com",
  pressEmail: "research@chatgptagencyusa.com",
  foundedYear: 2024,
  tagline: "US ChatGPT SEO, OpenAI Ads & Enterprise GPT Engineering",
  description:
    "US-based ChatGPT agency engineering brand citations across ChatGPT Search, Perplexity, and Claude, alongside OpenAI advertising and zero-data-retention custom GPT systems.",
  primaryAction: {
    label: "Book an audit",
    href: "/contact",
  },
  secondaryAction: {
    label: "Run readiness grader",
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
    { label: "Services", href: "/services", description: "GEO, ChatGPT Ads, Custom GPTs, and enterprise RAG." },
    { label: "Work", href: "/work", description: "Measured citation lift and engineering engagement blueprints." },
    { label: "Industries", href: "/industries", description: "Playbooks for SaaS, commerce, legal, finance, and healthcare." },
    { label: "Blog", href: "/blog", description: "Field studies, technical guides, and GEO benchmarks." },
    { label: "Tools", href: "/tools", description: "Interactive GEO readiness grader and automation ROI calculator." },
    { label: "Pricing", href: "/pricing", description: "Fixed-fee audits, build sprints, and senior US retainers." },
    { label: "Glossary", href: "/glossary", description: "Plain-English reference for AI search and OpenAI systems." },
    { label: "About", href: "/about", description: "Onshore engineers and search researchers in Austin and New York." },
    { label: "Contact", href: "/contact", description: "Request a baseline citation audit or technical scope." },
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
        { label: "ChatGPT SEO & GEO", href: "/services/chatgpt-seo-geo" },
        { label: "ChatGPT Advertising", href: "/services/chatgpt-advertising" },
        { label: "Custom GPTs & RAG", href: "/services/custom-gpt-development" },
        { label: "Workflow Automation", href: "/services/ai-workflow-automation" },
        { label: "AI Visibility Audit", href: "/services/ai-visibility-audit" },
      ],
    },
    {
      heading: "Research",
      links: [
        { label: "Field Studies & Blog", href: "/blog" },
        { label: "Case Blueprints", href: "/work" },
        { label: "Industries", href: "/industries" },
        { label: "GEO & LLM Glossary", href: "/glossary" },
        { label: "Readiness Grader & ROI", href: "/tools" },
      ],
    },
    {
      heading: "Agency",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Pricing & Models", href: "/pricing" },
        { label: "Book an Audit", href: "/contact" },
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
