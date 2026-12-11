import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { WorkStripsSection } from "@/components/home/work-strips";

export const metadata = buildMetadata({
  title: "Work & ROAS Blueprints: US ChatGPT Ads & Shopping Feed Results",
  description:
    "Explore our modeled US engagement blueprints across top-25 SKU Shopify shopping feeds, B2B SaaS Context Hint pipelines, seasonal promo CPC scaling, and FinTech Paid + GEO.",
  path: "/work",
  image: "/images/plate-prompt-taxonomy.jpg",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work" }]}
        titleLines={["Campaign", "blueprints."]}
        standfirst="Every blueprint details the exact auction bottleneck, Context Hint or product feed intervention, CAPI stack, and holdout verification method."
        metaNote="Client names and outcomes shown below represent anonymized, modeled US engagement blueprints calibrated to published 2026 OpenAI Ads benchmarks."
      />
      <WorkStripsSection />
    </>
  );
}
