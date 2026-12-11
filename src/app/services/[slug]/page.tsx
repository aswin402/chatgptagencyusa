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
      <section className="w-full bg-[var(--surface)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="type-head text-[var(--ink)]">The bottleneck</h2>
            <p className="type-small text-[var(--muted)] max-w-[34ch]">
              Who hires us for this: {service.audience}
            </p>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-6 max-w-[58ch]">
            <p className="type-lead text-[var(--ink)]">{service.problemStatement}</p>
            <p className="type-body text-[var(--muted)]">
              {service.engineeringApproach}
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables & Stack */}
      <section className="w-full bg-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-6">
            <h2 className="type-head text-[var(--ink)]">What ships</h2>
            <div className="flex flex-col gap-2">
              <span className="type-small font-medium text-[var(--muted)]">
                Production stack
              </span>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-[var(--surface)] px-3 py-1.5 type-small text-[var(--ink)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2">
              <Button asChild size="lg">
                <Link href={`/contact?service=${service.slug}`}>
                  Scope {service.shortName}
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-5">
            {service.deliverables.map((item, idx) => (
              <RevealBlock
                key={item.title}
                delay={idx * 0.05}
                className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col gap-2"
              >
                <h3 className="type-lead font-medium text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="type-body text-[var(--muted)]">{item.detail}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes Ledger */}
      <section className="w-full bg-[var(--ink)] text-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <h2 className="type-head text-[var(--bg)]">Benchmark targets</h2>
            <p className="type-small text-[var(--field-dark-muted)] max-w-[34ch]">
              Modeled performance standards and release gates enforced across US engagements.
            </p>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-8">
            {service.outcomes.map((row) => (
              <div
                key={row.caption}
                className="grid grid-cols-[minmax(4.5rem,auto)_minmax(2.4rem,auto)_1fr] sm:grid-cols-[7.5rem_4rem_1fr] items-baseline gap-x-2"
              >
                <span className="text-right text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.05em]">
                  <RollingFigure value={row.whole} />
                </span>
                <span className="text-left text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.05em] text-[var(--accent-ink)]">
                  {row.decimal ? <RollingFigure value={row.decimal} /> : null}
                </span>
                <p className="col-span-3 sm:col-span-1 mt-2 sm:mt-0 type-small text-[var(--field-dark-muted)]">
                  {row.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open FAQs */}
      <section className="w-full bg-[var(--bg)] py-20 md:py-28">
        <div className="editorial-frame flex flex-col gap-12">
          <h2 className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-medium text-[var(--muted)]">
            {service.shortName} questions
          </h2>
          <div className="flex flex-col gap-12">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
              >
                <h3 className="lg:col-span-6 text-[clamp(1.35rem,2.1vw,1.9rem)] font-medium leading-[1.15] text-[var(--ink)]">
                  {faq.question}
                </h3>
                <p className="lg:col-start-8 lg:col-span-5 type-body text-[var(--ink)]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Blueprints & Field Research */}
      <section className="w-full bg-[var(--surface)] py-16 md:py-24">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10">
          {relatedWork.length > 0 ? (
            <div className="lg:col-span-6 flex flex-col gap-5">
              <h2 className="type-lead font-medium text-[var(--ink)]">
                Related case blueprints
              </h2>
              <div className="flex flex-col gap-3">
                {relatedWork.map((work) => (
                  <Link
                    key={work.slug}
                    href={`/work/${work.slug}`}
                    className="bg-[var(--bg)] p-6 flex flex-col gap-2 hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
                  >
                    <span className="font-medium type-body">
                      {work.clientLabel}: {work.title}
                    </span>
                    <span className="type-small opacity-80">{work.summary}</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          {relatedPosts.length > 0 ? (
            <div className="lg:col-span-6 flex flex-col gap-5">
              <h2 className="type-lead font-medium text-[var(--ink)]">
                Related technical guides
              </h2>
              <div className="flex flex-col gap-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-[var(--bg)] p-6 flex flex-col gap-2 hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
                  >
                    <span className="font-medium type-body">
                      {post.title}
                    </span>
                    <span className="type-small opacity-80">{post.excerpt}</span>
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
