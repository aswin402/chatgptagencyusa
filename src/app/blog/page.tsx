import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { BlogBrowser } from "@/components/blog/blog-browser";

export const metadata = buildMetadata({
  title: "Blog & Research: 2026 OpenAI Ads Manager, Context Hints & CAPI Guides",
  description:
    "Empirical US ChatGPT advertising guides covering second-price CPC/CPM benchmarks, Context Hints vs. keywords, top-25 SKU shopping feeds, CAPI tracking, and Paid + GEO splits.",
  path: "/blog",
  image: "/images/plate-hero-manilla.jpg",
  keywords: [
    "ChatGPT Ads blog",
    "OpenAI Ads Manager benchmarks 2026",
    "Context Hints guide",
    "ChatGPT shopping ads feed optimization",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        titleLines={["Field studies,", "not filler."]}
        standfirst="2026 OpenAI Ads Manager math, Context Hint blueprints, top-25 SKU shopping feed guides, and CAPI attribution specs written by our US practice leads."
        metaNote="Every guide opens with a 3-bullet executive summary, named author credentials, and verified revision dates."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame">
          <BlogBrowser />
        </div>
      </section>
    </>
  );
}
