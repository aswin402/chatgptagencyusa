import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pricingTiers, pricingTransparencyPolicies } from "@/data/pricing";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Pricing: Transparent US ChatGPT Ads Agency Retainers",
  description:
    "Fixed-fee $3,500 ChatGPT Ads & GEO audits, $5,500/month senior US OpenAI Ads Manager retainers, and $10,500/month full-funnel Ads + GEO scale tiers with 0% media spend markup.",
  path: "/pricing",
  keywords: [
    "ChatGPT ads agency pricing USA",
    "OpenAI Ads Manager agency cost",
    "ChatGPT advertising retainer rates",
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
        standfirst="Every engagement is quoted up front with onshore Austin and New York media buyers, quarterly terms, and direct client billing inside OpenAI Ads Manager."
      />

      <section className="w-full pb-20">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingTiers.map((tier) => {
            const isFeatured = Boolean(tier.featured);
            return (
              <article
                key={tier.id}
                className={`p-8 sm:p-9 flex flex-col justify-between gap-10 ${
                  isFeatured ? "paper-card-manilla" : "paper-card"
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                      {tier.name}
                    </h2>
                    <p className="type-body text-[var(--color-slate-dark)]">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2.5 pt-2">
                    <span className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.5rem,4vw,3.5rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                      {tier.price}
                    </span>
                    <span className="type-small text-[var(--muted)]">
                      {tier.period}
                    </span>
                  </div>

                  <p className="type-small text-[var(--muted)]">
                    {tier.description}
                  </p>

                  <ul className="flex flex-col gap-2.5 type-small text-[var(--color-slate-dark)] pt-2 list-disc pl-5">
                    {tier.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4 pt-4 border-t border-[var(--color-stone)]">
                  <p className="type-small text-[var(--muted)]">
                    Best for: {tier.idealFor}
                  </p>
                  <Button
                    asChild
                    variant={isFeatured ? "default" : "ink"}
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

      <section className="w-full pb-24">
        <div className="editorial-frame">
          <div className="paper-card-oat p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                Commercial ground rules
              </h2>
              <p className="type-body text-[var(--muted)] max-w-[38ch]">
                How we keep engineering incentives clean and predictable for CFOs and general counsel.
              </p>
              <Link
                href="/tools"
                className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] w-fit pt-2"
              >
                <span>Model payback in our ROAS &amp; CAC calculator</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pricingTransparencyPolicies.map((policy) => (
                <div
                  key={policy.title}
                  className="paper-card p-6 flex flex-col gap-2"
                >
                  <h3 className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold text-[var(--color-slate-dark)]">
                    {policy.title}
                  </h3>
                  <p className="type-small text-[var(--muted)]">
                    {policy.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
