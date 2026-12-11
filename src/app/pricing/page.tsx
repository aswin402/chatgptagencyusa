import Link from "next/link";
import { pricingTiers, pricingTransparencyPolicies } from "@/data/pricing";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Pricing: Transparent US ChatGPT Agency Engagement Models",
  description:
    "Fixed-fee $4,500 visibility audits, $8,500/month senior US GEO & engineering retainers, and fixed-scope $18,000+ enterprise RAG builds with zero API token markup.",
  path: "/pricing",
  keywords: [
    "ChatGPT agency pricing USA",
    "GEO agency cost",
    "OpenAI consulting rates US",
  ],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        titleLines={["Plain rates,", "zero markup."]}
        standfirst="Every engagement is quoted up front with onshore Austin and New York leadership, quarterly terms, and direct client billing for OpenAI API tokens and media."
      />

      {/* Three Engagement Tiers */}
      <section className="w-full bg-[var(--bg)] pb-20 md:pb-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {pricingTiers.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <article
                key={tier.id}
                className={`p-8 sm:p-10 flex flex-col justify-between gap-10 lg:col-span-4 ${
                  isFeatured
                    ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)]"
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <h2 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                      {tier.name}
                    </h2>
                    <p
                      className={`type-body ${
                        isFeatured
                          ? "text-[var(--accent-ink)]"
                          : "text-[var(--ink)]"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2 pt-2">
                    <span className="text-[clamp(2.6rem,4.5vw,4.25rem)] font-medium leading-none tracking-[-0.05em] tabular-nums">
                      {tier.price}
                    </span>
                    <span
                      className={`type-small ${
                        isFeatured
                          ? "text-[var(--accent-ink)]/85"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {tier.period}
                    </span>
                  </div>

                  <p
                    className={`type-small ${
                      isFeatured
                        ? "text-[var(--accent-ink)]/90"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="flex flex-col gap-2.5 type-small pt-2 list-disc pl-5">
                    {tier.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <p
                    className={`type-small ${
                      isFeatured
                        ? "text-[var(--accent-ink)]/80"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    Best for: {tier.idealFor}
                  </p>
                  <Button
                    asChild
                    variant={isFeatured ? "paper" : "ink"}
                    size="lg"
                    className="w-full"
                  >
                    <Link href={tier.ctaHref}>{tier.ctaLabel}</Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Commercial Policies */}
      <section className="w-full bg-[var(--ink)] text-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="type-head text-[var(--bg)]">
              Commercial ground rules
            </h2>
            <p className="type-body text-[var(--field-dark-muted)] max-w-[38ch]">
              How we keep engineering incentives clean and predictable for CFOs and general counsel.
            </p>
            <Link
              href="/tools"
              className="editorial-link type-small font-medium text-[var(--bg)] w-fit pt-2"
            >
              Model payback in our ROI calculator
            </Link>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pricingTransparencyPolicies.map((policy) => (
              <div
                key={policy.title}
                className="bg-[var(--field-dark-surface)] p-6 flex flex-col gap-2"
              >
                <h3 className="type-lead font-medium text-[var(--bg)]">
                  {policy.title}
                </h3>
                <p className="type-small text-[var(--field-dark-muted)]">
                  {policy.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
