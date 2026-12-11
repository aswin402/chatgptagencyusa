import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/work";
import { getServiceBySlug } from "@/data/services";
import { mediaAssets } from "@/data/media";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { RollingFigure } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return buildMetadata({
    title: `${study.clientLabel}: ${study.title}`,
    description: study.summary,
    path: `/work/${study.slug}`,
    image: mediaAssets[study.heroImage].src,
  });
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const relatedServices = study.serviceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.title, path: `/work/${study.slug}` },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work", href: "/work" },
          { label: study.clientLabel },
        ]}
        titleLines={[study.clientLabel, study.title]}
        standfirst={study.summary}
        metaNote={`${study.industry} · ${study.engagementType} · ${study.duration} · ${study.year}${study.isIllustrativeBlueprint ? " (Illustrative US engagement blueprint)" : ""}`}
        heroImage={study.heroImage}
      />

      {/* Results Strip on Warm Manilla Card */}
      <section className="w-full pb-12">
        <div className="editorial-frame">
          <div className="paper-card-manilla p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {study.results.map((item) => (
              <div key={item.label} className="flex flex-col gap-3">
                <div className="flex items-baseline gap-1 font-[family-name:var(--font-editorial-serif)] text-[clamp(2.85rem,5vw,4.25rem)] leading-none text-[var(--color-slate-dark)]">
                  <RollingFigure value={item.whole} />
                  {item.decimal ? (
                    <span className="text-[var(--muted)]">
                      <RollingFigure value={item.decimal} />
                    </span>
                  ) : null}
                  <span className="type-subheading-sans ml-1 text-[var(--muted)]">
                    {item.unit}
                  </span>
                </div>
                <p className="type-small text-[var(--color-slate-dark)] max-w-[32ch]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge & Engineering Intervention */}
      <section className="w-full py-12 md:py-16">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="type-display-serif text-[var(--color-slate-dark)]">
              The challenge
            </h2>
            <p className="type-body text-[var(--muted)]">{study.challenge}</p>

            <div className="flex flex-col gap-2.5 pt-2">
              <span className="type-small font-semibold text-[var(--color-slate-dark)]">
                Production stack shipped
              </span>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[10px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-3 py-1.5 type-small text-[var(--color-slate-dark)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="type-display-serif text-[var(--color-slate-dark)]">
              What we engineered
            </h2>
            <ol className="flex flex-col gap-4">
              {study.intervention.map((step) => (
                <li
                  key={step}
                  className="paper-card p-6 type-body text-[var(--color-slate-dark)]"
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Related Services + CTA */}
      <section className="w-full py-16 pb-24">
        <div className="editorial-frame">
          <div className="paper-card-oat p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                Run this playbook on your domain
              </h2>
              <p className="type-body text-[var(--muted)] max-w-[44ch]">
                Start with our 10-day visibility audit or scope a fixed-fee sprint directly with our Austin and New York leads.
              </p>
              <div className="pt-2">
                <Button asChild variant="default" size="lg">
                  <Link href="/contact">Book an audit</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-3">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="paper-card p-5 flex items-baseline justify-between gap-4 hover:bg-[var(--color-manilla)] transition-colors"
                >
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold text-[var(--color-slate-dark)]">
                    {srv.name}
                  </span>
                  <span className="inline-flex items-center gap-2 type-small tabular-nums text-[var(--muted)]">
                    <span>{srv.startingPrice}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
