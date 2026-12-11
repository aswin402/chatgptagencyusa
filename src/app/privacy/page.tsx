import { siteConfig } from "@/config/site";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How ChatGPT Agency USA handles inquiry data, Zero Data Retention client policies, and analytics privacy.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
        titleLines={["Privacy", "policy."]}
        standfirst="Plain-English data handling practices for visitors and US enterprise clients of chatgptagencyusa.com."
        metaNote="Effective December 11, 2026"
      />
      <section className="w-full bg-[var(--bg)] pb-24">
        <div className="editorial-frame max-w-[68ch] flex flex-col gap-8 type-body text-[var(--ink)]">
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              1. Information you share voluntarily
            </h2>
            <p className="text-[var(--muted)]">
              When you submit an audit inquiry on {siteConfig.domain}, we collect only the name, work email, company, domain, and project notes you explicitly provide. We use those details solely to evaluate your technical request and reply to you. We never sell, rent, or broker contact lists.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              2. Interactive diagnostic tools
            </h2>
            <p className="text-[var(--muted)]">
              Our Readiness Grader and ROI Calculator on /tools run entirely inside your browser session. Inputs entered into those utilities are not transmitted to third-party advertising networks or stored in model-training pools.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              3. Client confidentiality &amp; Zero Data Retention
            </h2>
            <p className="text-[var(--muted)]">
              Enterprise RAG, Custom GPT, and technical audit engagements are governed by mutual NDAs and client-owned OpenAI organization agreements configured for Zero Data Retention (ZDR) wherever applicable.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="type-lead font-medium">
              4. Contact for deletion requests
            </h2>
            <p className="text-[var(--muted)]">
              Email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="editorial-link text-[var(--ink)] font-medium"
              >
                {siteConfig.email}
              </a>{" "}
              to request access to or deletion of any inquiry correspondence.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
