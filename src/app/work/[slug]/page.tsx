import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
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

      {/* Results Strip */}
      <section className="w-full bg-[var(--ink)] text-[var(--bg)] py-16 md:py-24">
        <div className="editorial-frame grid grid-cols-1 md:grid-cols-3 gap-10">
          {study.results.map((item) => (
            <div key={item.label} className="flex flex-col gap-3">
              <div className="flex items-baseline gap-1 text-[clamp(3rem,5.5vw,5rem)] font-medium leading-none tracking-[-0.05em]">
                <RollingFigure value={item.whole} />
                {item.decimal ? (
                  <span className="text-[var(--accent-ink)]">
                    <RollingFigure value={item.decimal} />
                  </span>
                ) : null}
                <span className="type-lead ml-1 text-[var(--field-dark-muted)]">
                  {item.unit}
                </span>
              </div>
              <p className="type-small text-[var(--field-dark-muted)] max-w-[32ch]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Challenge & Engineering Intervention */}
      <section className="w-full bg-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="type-head text-[var(--ink)]">The challenge</h2>
            <p className="type-body text-[var(--muted)]">{study.challenge}</p>

            <div className="flex flex-col gap-2 pt-4">
              <span className="type-small font-medium text-[var(--ink)]">
                Production stack shipped
              </span>
              <div className="flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[var(--surface)] px-3 py-1.5 type-small text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-6">
            <h2 className="type-head text-[var(--ink)]">What we engineered</h2>
            <ol className="flex flex-col gap-4">
              {study.intervention.map((step) => (
                <li
                  key={step}
                  className="bg-[var(--surface)] p-6 type-body text-[var(--ink)]"
                >
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Editorial Photo Strip */}
      <section className="w-full bg-[var(--surface)] py-16">
        <div className="editorial-frame grid grid-cols-2 lg:grid-cols-4 gap-3">
          {study.stripImages.map((key, idx) => {
            const asset = mediaAssets[key];
            return (
              <div
                key={`${key}-${idx}`}
                className="relative aspect-[4/3] overflow-clip bg-[var(--ink)]"
              >
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover photo-archival"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Services + CTA */}
      <section className="w-full bg-[var(--bg)] py-20">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="type-head text-[var(--ink)]">
              Run this playbook on your domain
            </h2>
            <p className="type-body text-[var(--muted)] max-w-[46ch]">
              Start with our 10-day visibility audit or scope a fixed-fee sprint directly with our Austin and New York leads.
            </p>
            <div className="pt-2">
              <Button asChild size="lg">
                <Link href="/contact">Book an audit</Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-3">
            {relatedServices.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="bg-[var(--surface)] p-6 flex items-baseline justify-between gap-4 hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
              >
                <span className="type-lead font-medium">
                  {srv.name}
                </span>
                <span className="type-small tabular-nums opacity-80">
                  {srv.startingPrice}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
