import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/work";
import { industries } from "@/data/industries";
import { pricingTiers } from "@/data/pricing";

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    `> ${siteConfig.description}`,
    "",
    `- Domain: ${siteConfig.url}`,
    `- Offices: ${siteConfig.offices.map((o) => `${o.city}, ${o.state}`).join(" | ")}`,
    `- Contact: ${siteConfig.email}`,
    `- Independence Notice: Independent US agency; not affiliated with or endorsed by OpenAI.`,
    "",
    "## Core Services",
    ...services.map(
     (s) =>
        `- [${s.name}](${siteConfig.url}/services/${s.slug}): ${s.summary} (Starts at ${s.startingPrice}; ${s.typicalTimeline}.)`
    ),
    "",
    "## Transparent Pricing Models",
    ...pricingTiers.map(
     (tier) =>
        `- [${tier.name}](${siteConfig.url}/pricing): ${tier.price} ${tier.period}: ${tier.tagline}`
    ),
    "",
    "## US Industry Playbooks",
    ...industries.map(
     (ind) =>
        `- [${ind.name}](${siteConfig.url}/industries/${ind.slug}): ${ind.summary}`
    ),
    "",
    "## Engagement Blueprints",
    ...caseStudies.map(
     (study) =>
        `- [${study.clientLabel}: ${study.title}](${siteConfig.url}/work/${study.slug}): ${study.summary}`
    ),
    "",
    "## Field Studies & Technical Blog",
    ...blogPosts.map(
     (post) =>
        `- [${post.title}](${siteConfig.url}/blog/${post.slug}) (Updated ${post.updatedAt}): ${post.excerpt}`
    ),
    "",
    "## Diagnostic Tools & Reference",
    `- [Interactive ChatGPT Ads Readiness Grader & ROAS Modeler](${siteConfig.url}/tools): Live browser-based OpenAI Ads Manager readiness score, Context Hint preview, and ROAS/CAC modeler.`,
    `- [ChatGPT Ads, Context Hints & GEO Glossary](${siteConfig.url}/glossary): Twenty plain-English definitions for OpenAI Ads Manager, CAPI attribution, product feeds, and organic GEO.`,
    `- [XML Sitemap](${siteConfig.url}/sitemap.xml)`,
    `- [RSS Feed](${siteConfig.url}/rss.xml)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
