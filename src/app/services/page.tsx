import Link from "next/link";
import { services } from "@/data/services";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { ParallaxPhoto, RevealBlock } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Services: ChatGPT SEO, OpenAI Ads & Custom GPT Engineering",
  description:
    "Five specialized US agency practices spanning ChatGPT Search optimization (GEO), conversational ChatGPT Ads, private enterprise RAG, workflow agents, and 10-day visibility audits.",
  path: "/services",
  keywords: [
    "ChatGPT agency services USA",
    "GEO services",
    "OpenAI enterprise development",
    "ChatGPT advertising agency",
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
        standfirst="Every engagement pairs search architecture with full-stack OpenAI engineering in Austin and New York."
        metaNote="Direct pass-through pricing on all OpenAI API tokens and media spend. Full client IP ownership from day one."
      />

      <section className="w-full bg-[var(--surface)] py-16 md:py-24">
        <div className="editorial-frame flex flex-col gap-12">
          {services.map((service, idx) => (
            <RevealBlock key={service.slug} delay={idx * 0.05}>
              <article className="bg-[var(--bg)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-5">
                  <ParallaxPhoto
                    assetKey={service.heroImage}
                    aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
                    className="h-full"
                    travelPercent={4}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 type-small text-[var(--muted)]">
                      <span>{service.serviceType}</span>
                      <span className="tabular-nums font-medium text-[var(--ink)]">
                        {service.startingPrice}
                      </span>
                    </div>
                    <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[var(--ink)]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="hover:text-[var(--accent)] transition-colors"
                      >
                        {service.name}
                      </Link>
                    </h2>
                    <p className="type-body text-[var(--ink)] max-w-[54ch]">
                      {service.summary}
                    </p>
                    <p className="type-small text-[var(--muted)] max-w-[54ch]">
                      Best for: {service.audience}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="type-small text-[var(--muted)]">
                      {service.typicalTimeline}
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button asChild variant="ink">
                        <Link href={`/services/${service.slug}`}>
                          Inspect scope
                        </Link>
                      </Button>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="editorial-link type-small font-medium text-[var(--accent)]"
                      >
                        Request proposal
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
