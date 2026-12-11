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
  title: "GEO, ChatGPT SEO & OpenAI Engineering Glossary (2026)",
  description:
    "Plain-English technical definitions for Generative Engine Optimization (GEO), OAI-SearchBot, GPTBot, llms.txt, Prompt Fan-Out, Hybrid RAG, and Zero Data Retention.",
  path: "/glossary",
  keywords: [
    "GEO glossary",
    "ChatGPT SEO terminology",
    "OAI-SearchBot definition",
    "Zero Data Retention OpenAI",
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
        standfirst="Twenty core technical terms behind ChatGPT Search retrieval, OpenAI crawlers, conversational advertising, and private enterprise RAG."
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
