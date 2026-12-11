import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/interactive";
import { GeoReadinessWidget } from "@/components/tools/geo-readiness-widget";
import { RoiCalculator } from "@/components/tools/roi-calculator";

export const metadata = buildMetadata({
  title: "Interactive GEO Readiness Grader & ChatGPT ROI Calculator",
  description:
    "Score your website's ChatGPT Search retrieval readiness, preview a starter /llms.txt manifest, and model OpenAI workflow automation payback in real time.",
  path: "/tools",
  keywords: [
    "ChatGPT readiness audit tool",
    "GEO readiness score",
    "llms.txt generator preview",
    "AI automation ROI calculator",
  ],
});

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
        ])}
      />
      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tools" }]}
        titleLines={["Interactive", "diagnostic tools."]}
        standfirst="Two working utilities used by our Austin and New York leads during client scoping, no email gate required."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame">
          <Tabs defaultValue="grader">
            <TabsList aria-label="Choose diagnostic tool">
              <TabsTrigger value="grader">
                ChatGPT Search Readiness Grader &amp; llms.txt
              </TabsTrigger>
              <TabsTrigger value="roi">
                Automation &amp; GEO ROI Calculator
              </TabsTrigger>
            </TabsList>

            <TabsContent value="grader">
              <GeoReadinessWidget />
            </TabsContent>

            <TabsContent value="roi">
              <RoiCalculator />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
