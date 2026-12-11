import { notFound } from "next/navigation";
import Link from "next/link";
import { industries, getIndustryBySlug } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";
import { getCaseStudyBySlug } from "@/data/work";
import { mediaAssets } from "@/data/media";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return industries.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getIndustryBySlug(slug);
  if (!vertical) return {};

  return buildMetadata({
    title: `${vertical.name}: ChatGPT Ads Playbook`,
    description: vertical.summary,
    path: `/industries/${vertical.slug}`,
    image: mediaAssets[vertical.heroImage].src,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getIndustryBySlug(slug);
  if (!vertical) notFound();

  const recommendedServices = vertical.recommendedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedWork = getCaseStudyBySlug(vertical.relatedWorkSlug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: vertical.name, path: `/industries/${vertical.slug}` },
        ])}
      />

      <EditorialPageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: vertical.shortName },
        ]}
        titleLines={[vertical.shortName, "ads playbook."]}
        standfirst={vertical.headline}
        metaNote={`Compliance profile: ${vertical.complianceNotes}`}
        heroImage={vertical.heroImage}
      />

      <section className="w-full pb-12">
        <div className="editorial-frame">
          <div className="paper-card-oat p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                How buyers prompt
              </h2>
              <p className="type-body text-[var(--muted)]">
                {vertical.buyerBehavior}
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-semibold text-[var(--muted)]">
                Real commercial prompts &amp; Context Hint seeds we target
              </p>
              {vertical.samplePrompts.map((prompt) => (
                <blockquote
                  key={prompt}
                  className="paper-card p-6 type-lead text-[var(--color-slate-dark)]"
                >
                  &ldquo;{prompt}&rdquo;
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <h2 className="type-display-serif text-[var(--color-slate-dark)]">
              First 90-day focus
            </h2>
            <p className="type-body text-[var(--muted)] max-w-[40ch]">
              Concrete technical and editorial workstreams that move qualified pipeline in {vertical.name}.
            </p>
            <div className="pt-2">
              <Button asChild variant="default" size="lg">
                <Link href={`/contact?industry=${vertical.slug}`}>
                  Scope {vertical.shortName} audit
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            {vertical.priorities.map((priority) => (
              <div
                key={priority.title}
                className="paper-card p-6 sm:p-8 flex flex-col gap-2"
              >
                <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                  {priority.title}
                </h3>
                <p className="type-body text-[var(--muted)]">
                  {priority.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full pb-24">
        <div className="editorial-frame">
          <div className="paper-card-manilla p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                Recommended services
              </h2>
              <div className="flex flex-col gap-3">
                {recommendedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="paper-card p-5 flex items-baseline justify-between gap-4 hover:bg-[var(--color-oat-warm)]/60 transition-colors"
                  >
                    <span className="font-[family-name:var(--font-editorial-sans)] font-semibold text-[var(--color-slate-dark)]">
                      {srv.name}
                    </span>
                    <span className="type-small tabular-nums text-[var(--muted)]">
                      {srv.startingPrice}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {relatedWork ? (
              <div className="lg:col-span-6 flex flex-col gap-4">
                <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                  Matching case blueprint
                </h2>
                <Link
                  href={`/work/${relatedWork.slug}`}
                  className="paper-card p-6 flex flex-col gap-3 hover:bg-[var(--color-oat-warm)]/60 transition-colors"
                >
                  <span className="type-subheading-sans text-[var(--color-slate-dark)]">
                    {relatedWork.clientLabel}: {relatedWork.title}
                  </span>
                  <p className="type-body text-[var(--muted)]">
                    {relatedWork.summary}
                  </p>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
