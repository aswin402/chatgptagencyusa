import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { WorkStripsSection } from "@/components/home/work-strips";

export const metadata = buildMetadata({
  title: "Work & Engagement Blueprints: Measured AI Search & OpenAI Results",
  description:
    "Explore our US engagement blueprints across B2B SaaS GEO, D2C ChatGPT Ads, zero-data-retention legal RAG, and multi-location healthcare citations.",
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
        titleLines={["Engagement", "blueprints."]}
        standfirst="Every blueprint details the exact technical bottleneck, retrieval or engineering intervention, stack, and measurement method."
        metaNote="Client names and outcomes shown below represent anonymized, modeled US engagement blueprints illustrating our methodology and target benchmarks."
      />
      <WorkStripsSection />
    </>
  );
}
