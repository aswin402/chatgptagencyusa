import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto, RevealBlock } from "@/components/motion/primitives";

export const metadata = buildMetadata({
  title: "Industries: US ChatGPT Ads & Shopping Feed Playbooks",
  description:
    "Vertical-specific OpenAI Ads Manager, Context Hint, shopping feed, and policy-compliant paid + organic playbooks for D2C Commerce, B2B SaaS, Finance & Legal, and Consumer Services.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        titleLines={["Four verticals,", "distinct auctions."]}
        standfirst="CPC floors, OpenAI ad eligibility boundaries, and buyer prompt constraints shift sharply by vertical. We build dedicated Context Hint and feed playbooks instead of generic templates."
      />

      <section className="w-full pb-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-2 gap-6">
          {industries.map((vertical, idx) => (
            <RevealBlock key={vertical.slug} delay={idx * 0.06}>
              <article className="paper-card h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-5">
                  <Link href={`/industries/${vertical.slug}`} className="block">
                    <ParallaxPhoto
                      assetKey={vertical.heroImage}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-[18px]"
                      travelPercent={4}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                    />
                  </Link>
                  <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                    <Link
                      href={`/industries/${vertical.slug}`}
                      className="hover:underline underline-offset-4 decoration-1"
                    >
                      {vertical.name}
                    </Link>
                  </h2>
                  <p className="type-body text-[var(--muted)]">
                    {vertical.summary}
                  </p>
                  <p className="type-small rounded-[14px] bg-[var(--color-ivory-medium)] p-4 text-[var(--color-slate-dark)]">
                    <strong className="font-semibold">Compliance scope: </strong>
                    {vertical.complianceNotes}
                  </p>
                </div>

                <Link
                  href={`/industries/${vertical.slug}`}
                  className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] w-fit"
                >
                  <span>Read {vertical.shortName} playbook</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>
    </>
  );
}
