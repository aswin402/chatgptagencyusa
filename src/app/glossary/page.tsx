import { glossaryTerms } from "@/data/glossary";
import {
  breadcrumbJsonLd,
  buildMetadata,
  definedTermSetJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { GlossaryBrowser } from "@/components/glossary/glossary-browser";

export const metadata = buildMetadata({
  title: "ChatGPT Ads, OpenAI Ads Manager & GEO Glossary (2026)",
  description:
    "Plain-English definitions for OpenAI Ads Manager, Context Hints, Sponsored Units, Second-Price Auctions, OpenAI Pixel & CAPI, SKU Feed Concentration, Holdout Tests, and GEO.",
  path: "/glossary",
  keywords: [
    "ChatGPT ads glossary",
    "Context Hints definition",
    "OpenAI Conversions API CAPI",
    "Sponsored Unit specs",
  ],
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
          ]),
          definedTermSetJsonLd(glossaryTerms),
        ]}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Glossary" }]}
        titleLines={["Plain definitions,", "zero jargon."]}
        standfirst="Twenty core technical terms behind OpenAI Ads Manager auctions, Context Hints, shopping product feeds, CAPI attribution, and organic GEO."
        metaNote="Structured with Schema.org DefinedTermSet markup for clean machine and human extraction."
      />

      <section className="w-full bg-[var(--bg)] pb-24 md:pb-32">
        <div className="editorial-frame">
          <GlossaryBrowser />
        </div>
      </section>
    </>
  );
}
