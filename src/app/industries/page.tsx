import Link from "next/link";
import { industries } from "@/data/industries";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto, RevealBlock } from "@/components/motion/primitives";

export const metadata = buildMetadata({
  title: "Industries: US ChatGPT SEO & Enterprise OpenAI Playbooks",
  description:
    "Industry-specific GEO, ChatGPT Ads, and Zero Data Retention RAG architectures for B2B SaaS, D2C Commerce, Legal & Finance, and Healthcare.",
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
        titleLines={["Four verticals,", "distinct rules."]}
        standfirst="Buyer prompt syntax, regulatory walls, and third-party citation sources differ sharply by industry. We build vertical-specific architectures instead of generic templates."
      />

      <section className="w-full bg-[var(--surface)] py-16 md:py-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-2 gap-8">
          {industries.map((vertical, idx) => (
            <RevealBlock key={vertical.slug} delay={idx * 0.06}>
              <article className="bg-[var(--bg)] h-full flex flex-col justify-between">
                <Link href={`/industries/${vertical.slug}`} className="group block">
                  <ParallaxPhoto
                    assetKey={vertical.heroImage}
                    aspectClass="aspect-[16/10]"
                    travelPercent={4}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                  <div className="p-6 sm:p-8 flex flex-col gap-4">
                    <h2 className="text-[clamp(1.6rem,2.4vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {vertical.name}
                    </h2>
                    <p className="type-body text-[var(--muted)]">
                      {vertical.summary}
                    </p>
                    <p className="type-small bg-[var(--surface)] p-4 text-[var(--ink)]">
                      <span className="font-medium">Compliance scope: </span>
                      {vertical.complianceNotes}
                    </p>
                  </div>
                </Link>
                <div className="px-6 sm:px-8 pb-8">
                  <Link
                    href={`/industries/${vertical.slug}`}
                    className="editorial-link type-small font-medium text-[var(--accent)]"
                  >
                    Read {vertical.shortName} playbook
                  </Link>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>
    </>
  );
}
