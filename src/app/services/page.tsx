import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto, RevealBlock } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Services: ChatGPT Ads Management, Shopping Feeds & CAPI Tracking",
  description:
    "Five specialized US ChatGPT advertising practices spanning OpenAI Ads Manager execution, top-25 SKU shopping feeds, OpenAI Pixel & CAPI attribution, thread-matched landing pages, and Paid + GEO audits.",
  path: "/services",
  keywords: [
    "ChatGPT ads agency services USA",
    "OpenAI Ads Manager agency",
    "ChatGPT shopping ads management",
    "OpenAI Conversions API setup",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        titleLines={["Five practices,", "one US team."]}
        standfirst="Every engagement pairs paid AI media buyers with feed, landing-page, and CAPI attribution engineers in Austin and New York."
        metaNote="0% media spend markup on OpenAI Ads Manager. Client-owned ad accounts, pixels, feeds, and code from day one."
      />

      <section className="w-full pb-24">
        <div className="editorial-frame flex flex-col gap-8">
          {services.map((service, idx) => (
            <RevealBlock key={service.slug} delay={idx * 0.05}>
              <article className="paper-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <ParallaxPhoto
                    assetKey={service.heroImage}
                    aspectClass="aspect-[4/3]"
                    roundedClass="rounded-[18px]"
                    travelPercent={4}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                      <span>{service.serviceType}</span>
                      <span className="tabular-nums font-semibold text-[var(--color-slate-dark)]">
                        {service.startingPrice}
                      </span>
                    </div>
                    <h2 className="type-head text-[var(--color-slate-dark)]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:underline underline-offset-4 decoration-1"
                      >
                        {service.name}
                      </Link>
                    </h2>
                    <p className="type-body text-[var(--color-slate-dark)] max-w-[54ch]">
                      {service.summary}
                    </p>
                    <p className="type-small text-[var(--muted)] max-w-[54ch]">
                      Best for: {service.audience}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--color-stone)]">
                    <span className="type-small text-[var(--muted)]">
                      {service.typicalTimeline}
                    </span>
                    <div className="flex flex-wrap items-center gap-5">
                      <Button asChild variant="ivory" size="sm">
                        <Link href={`/services/${service.slug}`}>
                          Inspect scope
                        </Link>
                      </Button>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)]"
                      >
                        <span>Request proposal</span>
                        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>
    </>
  );
}
