import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getServiceBySlug } from "@/data/services";
import { getCaseStudyBySlug } from "@/data/work";
import { getBlogPostBySlug } from "@/data/blog";
import { mediaAssets } from "@/data/media";
import {
  buildMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { EditorialPageHeader } from "@/components/layout/page-header";
import { RevealBlock, RollingFigure } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name}: ${service.serviceType}`,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: mediaAssets[service.heroImage].src,
    keywords: service.seoKeywords,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedWork = service.relatedWorkSlugs
    .map((workSlug) => getCaseStudyBySlug(workSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedPosts = service.relatedBlogSlugs
    .map((postSlug) => getBlogPostBySlug(postSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const headlineWords = service.headline.split(" ");
  const splitIndex = Math.ceil(headlineWords.length / 2);
  const titleLines = [
    headlineWords.slice(0, splitIndex).join(" "),
    headlineWords.slice(splitIndex).join(" "),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          serviceJsonLd({
            name: service.name,
            description: service.summary,
            path: `/services/${service.slug}`,
            serviceType: service.serviceType,
          }),
          faqJsonLd(service.faqs),
        ]}
      />

      <EditorialPageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortName },
        ]}
        titleLines={titleLines}
        standfirst={service.summary}
        metaNote={`${service.startingPrice} · ${service.typicalTimeline}`}
        heroImage={service.heroImage}
      />

      {/* Problem & Engineering Approach */}
      <section className="w-full py-12">
        <div className="editorial-frame">
          <div className="paper-card-oat p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                The bottleneck
              </h2>
              <p className="type-small text-[var(--muted)] max-w-[34ch]">
                Who hires us for this: {service.audience}
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5 max-w-[58ch]">
              <p className="type-lead text-[var(--color-slate-dark)]">
                {service.problemStatement}
              </p>
              <p className="type-body text-[var(--muted)]">
                {service.engineeringApproach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Stack */}
      <section className="w-full py-16 md:py-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <h2 className="type-display-serif text-[var(--color-slate-dark)]">
              What ships
            </h2>
            <div className="flex flex-col gap-2.5">
              <span className="type-small font-semibold text-[var(--muted)]">
                Production stack
              </span>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[10px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-3 py-1.5 type-small text-[var(--color-slate-dark)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <Button asChild variant="default" size="lg">
                <Link href={`/contact?service=${service.slug}`}>
                  Scope {service.shortName}
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            {service.deliverables.map((item, idx) => (
              <RevealBlock
                key={item.title}
                delay={idx * 0.05}
                className="paper-card p-6 sm:p-8 flex flex-col gap-2"
              >
                <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                  {item.title}
                </h3>
                <p className="type-body text-[var(--muted)]">{item.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Benchmark Outcomes on Manilla Card */}
      <section className="w-full py-12">
        <div className="editorial-frame">
          <div className="paper-card-manilla p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <h2 className="type-display-serif text-[var(--color-slate-dark)]">
                Benchmark targets
              </h2>
              <p className="type-small text-[var(--color-slate-dark)]/80 max-w-[34ch]">
                Modeled performance standards and release gates enforced across US engagements.
              </p>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-6">
              {service.outcomes.map((row) => (
                <div
                  key={row.caption}
                  className="grid grid-cols-[minmax(4.5rem,auto)_minmax(2.4rem,auto)_1fr] sm:grid-cols-[7rem_3.5rem_1fr] items-baseline gap-x-2 pb-6 border-b border-[var(--color-slate-dark)]/15 last:border-b-0 last:pb-0"
                >
                  <span className="text-right font-[family-name:var(--font-editorial-serif)] text-[clamp(2.8rem,5vw,4.25rem)] leading-none text-[var(--color-slate-dark)]">
                    <RollingFigure value={row.whole} />
                  </span>
                  <span className="text-left font-[family-name:var(--font-editorial-serif)] text-[clamp(2.8rem,5vw,4.25rem)] leading-none text-[var(--muted)]">
                    {row.decimal ? <RollingFigure value={row.decimal} /> : null}
                  </span>
                  <p className="col-span-3 sm:col-span-1 mt-2 sm:mt-0 type-body text-[var(--color-slate-dark)]">
                    {row.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open FAQs */}
      <section className="w-full py-16 md:py-24">
        <div className="editorial-frame flex flex-col gap-10">
          <h2 className="type-display-serif text-[var(--color-slate-dark)]">
            {service.shortName} questions
          </h2>
          <div className="flex flex-col">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="py-7 border-b border-[var(--color-stone)] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
              >
                <h3 className="lg:col-span-5 type-subheading-sans text-[var(--color-slate-dark)]">
                  {faq.question}
                </h3>
                <p className="lg:col-span-7 type-body text-[var(--color-slate-dark)]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Blueprints & Field Research */}
      <section className="w-full pb-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-8">
          {relatedWork.length > 0 ? (
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                Related case blueprints
              </h2>
              <div className="flex flex-col gap-4">
                {relatedWork.map((work) => (
                  <Link
                    key={work.slug}
                    href={`/work/${work.slug}`}
                    className="paper-card p-6 flex flex-col gap-2 hover:bg-[var(--color-oat-warm)]/45 transition-colors"
                  >
                    <span className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold text-[var(--color-slate-dark)]">
                      {work.clientLabel}: {work.title}
                    </span>
                    <span className="type-small text-[var(--muted)]">
                      {work.summary}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {relatedPosts.length > 0 ? (
            <div className="lg:col-span-6 flex flex-col gap-4">
              <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
                Related technical guides
              </h2>
              <div className="flex flex-col gap-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="paper-card p-6 flex flex-col gap-2 hover:bg-[var(--color-oat-warm)]/45 transition-colors"
                  >
                    <span className="font-[family-name:var(--font-editorial-sans)] text-[17px] font-semibold text-[var(--color-slate-dark)]">
                      {post.title}
                    </span>
                    <span className="type-small text-[var(--muted)]">
                      {post.excerpt}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
