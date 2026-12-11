import { siteConfig } from "@/config/site";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";

export const metadata = buildMetadata({
  title: "Terms of Use & Independence Notice",
  description:
    "Website terms of use, advertising benchmark disclosures, and OpenAI trademark independence notice for ChatGPT Ads Agency USA.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms" },
        ])}
      />
      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms" }]}
        titleLines={["Terms of", "use."]}
        standfirst={`Clear disclosures governing editorial materials, advertising benchmark models, and independent trademark attribution on ${siteConfig.domain}.`}
        metaNote="Effective December 11, 2026"
      />
      <section className="w-full bg-[var(--bg)] pb-24">
        <div className="editorial-frame max-w-[68ch] flex flex-col gap-8 type-body text-[var(--ink)]">
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              1. Independent agency status
            </h2>
            <p className="text-[var(--muted)]">
              {siteConfig.name} ({siteConfig.domain}) is an independent United States paid AI advertising and search architecture agency. We are not affiliated with, sponsored by, or officially endorsed by OpenAI, L.L.C. &ldquo;ChatGPT&rdquo; and &ldquo;OpenAI&rdquo; are trademarks of OpenAI.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              2. No guaranteed auction or organic outcomes
            </h2>
            <p className="text-[var(--muted)]">
              OpenAI Ads Manager auctions and organic generative answer engines fluctuate with live bid competition, policy eligibility, and model updates. Content, case blueprints, and ROAS calculator outputs on this website are provided for planning and educational evaluation and do not constitute guarantees of fixed CPC, ROAS, or organic rankings.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              3. Governing statements of work
            </h2>
            <p className="text-[var(--muted)]">
              All paid audits, retainers, and software builds are governed exclusively by signed Master Services Agreements and Statements of Work executed between {siteConfig.name} and each client.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
