import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/interactive";
import { GeoReadinessWidget } from "@/components/tools/geo-readiness-widget";
import { RoiCalculator } from "@/components/tools/roi-calculator";

export const metadata = buildMetadata({
  title: "Interactive ChatGPT Ads Readiness Grader & ROAS/CAC Modeler",
  description:
    "Score your OpenAI Ads Manager tracking, Context Hint, and SKU feed readiness, generate a starter Sponsored Unit spec, and model blended ROAS and CAC in real time.",
  path: "/tools",
  keywords: [
    "ChatGPT ads readiness tool",
    "ChatGPT ads ROAS calculator",
    "Context Hint generator preview",
    "OpenAI Ads CPC CAC modeler",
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
        titleLines={["Interactive", "ads calculators."]}
        standfirst="Two live planning utilities used by our Austin and New York media buyers during client scoping—no email gate required."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame">
          <Tabs defaultValue="grader">
            <TabsList aria-label="Choose diagnostic tool">
              <TabsTrigger value="grader">
                ChatGPT Ads Readiness Grader &amp; Context Hint Spec
              </TabsTrigger>
              <TabsTrigger value="roi">
                ChatGPT Ads ROAS &amp; Blended CAC Modeler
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
