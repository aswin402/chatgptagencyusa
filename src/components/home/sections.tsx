import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { mediaAssets } from "@/data/media";
import { services } from "@/data/services";
import { pricingTiers } from "@/data/pricing";
import { getFeaturedBlogPosts } from "@/data/blog";
import { getTeamMemberById } from "@/data/team";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  InkFillStatement,
  MagneticAction,
  ParallaxPhoto,
  RevealBlock,
  RollingFigure,
} from "@/components/motion/primitives";
import { GeoReadinessWidget } from "@/components/tools/geo-readiness-widget";

export function IntroEditorial() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2
              id="intro-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              {homepageContent.intro.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <InkFillStatement
              text={homepageContent.intro.statement}
              className="type-lead"
            />
            <p className="type-body text-[var(--muted)]">
              {homepageContent.intro.body}
            </p>
          </div>
        </div>

        {/* Balanced Two-Column Warm Paper Layout: Oat Monograph Plate Left, 3 Ivory Shift Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 paper-card-oat p-5 sm:p-6 flex flex-col justify-between gap-6">
            <ParallaxPhoto
              assetKey={homepageContent.intro.imageKey}
              aspectClass="aspect-[4/3]"
              roundedClass="rounded-[18px]"
              travelPercent={5}
              sizes="(max-width: 1024px) 100vw, 480px"
              cursorLabel="Inspect"
            />
            <div className="px-2 pb-1 flex flex-col gap-2">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[14px] font-semibold text-[var(--color-slate-dark)]">
                Austin, TX &amp; New York, NY
              </p>
              <p className="type-small text-[var(--muted)]">
                {homepageContent.intro.sideNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4 flex-1">
              {homepageContent.intro.shifts.map((shift, idx) => (
                <RevealBlock
                  key={shift.stage}
                  delay={idx * 0.06}
                  className="paper-card p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline flex-1"
                >
                  <div className="sm:col-span-3">
                    <h3 className="font-[family-name:var(--font-editorial-sans)] text-[16px] font-semibold text-[var(--color-slate-dark)]">
                      {shift.stage}
                    </h3>
                  </div>
                  <div className="sm:col-span-4">
                    <p className="type-small text-[var(--muted)]">
                      Before: {shift.before}
                    </p>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="type-small font-medium text-[var(--color-slate-dark)]">
                      Now: {shift.after}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <div className="paper-card-oat px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <p className="type-small text-[var(--color-slate-dark)]">
                Backed by OpenAI Pixel, server-side CAPI, and matched-market holdouts.
              </p>
              <Link
                href={homepageContent.intro.studyLinkHref}
                data-cursor="Read"
                className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] shrink-0"
              >
                <span>{homepageContent.intro.studyLinkLabel}</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Three-Column Ivory Light Release-Style Practice Grid (#faf9f5, 24px radius, 1px #cccbc8 border)
 */
export function ServicesEditorialIndex() {
  return (
    <section
      aria-labelledby="services-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="pt-10 border-t border-[var(--color-stone)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[46ch]">
            <h2
              id="services-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              Five practices, one stack
            </h2>
            <p className="type-body text-[var(--muted)]">
              Every service is executed by onshore paid AI buyers, feed architects, and attribution engineers in Austin and New York.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[15px] font-medium text-[var(--color-slate-dark)] shrink-0"
          >
            <span>Explore all practices</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <RevealBlock key={service.slug} delay={index * 0.05}>
              <article className="paper-card h-full p-7 flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-[var(--color-oat-warm)]/45">
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                    <span>{service.serviceType}</span>
                    <span className="tabular-nums font-medium text-[var(--color-slate-dark)]">
                      {service.startingPrice}
                    </span>
                  </div>
                  <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                    <Link
                      href={`/services/${service.slug}`}
                      data-cursor="Explore"
                      className="hover:underline underline-offset-4 decoration-1"
                    >
                      {service.name}
                    </Link>
                  </h3>
                  <p className="type-body text-[var(--muted)]">
                    {service.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-[var(--color-stone)]">
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                    {service.typicalTimeline}
                  </span>
                  <Link
                    href={`/services/${service.slug}`}
                    data-cursor="Explore"
                    className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] shrink-0"
                  >
                    <span>Details</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </RevealBlock>
          ))}

          {/* 6th Card: Warm Manilla Invitation completing the balanced 3x2 grid */}
          <RevealBlock delay={0.25}>
            <article className="paper-card-manilla h-full p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold text-[var(--color-slate-dark)]">
                  Vertical Playbooks
                </span>
                <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                  Built for US vertical rules
                </h3>
                <p className="type-body text-[var(--color-slate-dark)]">
                  Explore ChatGPT Ads, product feed, and policy-compliant blueprints across D2C Commerce, B2B SaaS, Finance &amp; Legal, and US Consumer Services.
                </p>
              </div>
              <Link
                href="/industries"
                data-cursor="Explore"
                className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] w-fit"
              >
                <span>Browse four industry playbooks</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

export function LiveGraderSection() {
  return (
    <section
      aria-labelledby="live-grader-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-8">
        <div className="pt-10 border-t border-[var(--color-stone)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-5">
            <h2
              id="live-grader-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              Score your ads readiness
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="type-body max-w-[52ch] text-[var(--muted)]">
              Before spending a dollar in OpenAI Ads Manager, check your site against the five tracking, feed, and Context Hint gates that decide real ROAS.
            </p>
          </div>
        </div>
        <GeoReadinessWidget compact />
      </div>
    </section>
  );
}

export function StatsLedger() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame">
        <div className="pt-10 border-t border-[var(--color-stone)] grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
            <h2
              id="stats-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              {homepageContent.stats.headingLine1}{" "}
              {homepageContent.stats.headingLine2}
            </h2>
            <p className="type-small max-w-[36ch] text-[var(--muted)]">
              {homepageContent.stats.footnote}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            {homepageContent.stats.rows.map((row, idx) => (
              <RevealBlock
                key={row.caption}
                delay={idx * 0.05}
                className="py-7 border-b border-[var(--color-stone)] first:pt-0 grid grid-cols-[minmax(4.5rem,auto)_minmax(2.2rem,auto)_1fr] sm:grid-cols-[7.5rem_3.75rem_1fr] items-baseline gap-x-1 sm:gap-x-3"
              >
                <div className="text-right font-[family-name:var(--font-editorial-serif)] text-[clamp(2.85rem,5vw,4.25rem)] leading-none text-[var(--color-slate-dark)]">
                  <RollingFigure value={row.whole} />
                </div>
                <div className="text-left font-[family-name:var(--font-editorial-serif)] text-[clamp(2.85rem,5vw,4.25rem)] leading-none text-[var(--muted)]">
                  {row.decimal ? <RollingFigure value={row.decimal} /> : null}
                </div>
                <p className="col-span-3 sm:col-span-1 mt-2 sm:mt-0 type-body text-[var(--color-slate-dark)]">
                  {row.caption}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Exact Anthropic Three-Column Release Grid for Field Research & Blog (#faf9f5, 24px radius, 1px #cccbc8)
 */
export function BlogEditorialPreview() {
  const featured = getFeaturedBlogPosts();

  return (
    <section
      aria-labelledby="research-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="pt-10 border-t border-[var(--color-stone)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[48ch]">
            <h2
              id="research-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              Field research &amp; guides
            </h2>
            <p className="type-body text-[var(--muted)]">
              2026 OpenAI Ads Manager benchmarks, Context Hint frameworks, product feed math, and CAPI attribution guides written by our US practice leads.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[15px] font-medium text-[var(--color-slate-dark)] shrink-0"
          >
            <span>Read all 8 articles</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((post, idx) => {
            const author = getTeamMemberById(post.authorId);
            return (
              <RevealBlock key={post.slug} delay={idx * 0.07}>
                <article className="paper-card h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      data-cursor="Read"
                      className="block"
                    >
                      <ParallaxPhoto
                        assetKey={post.coverImage}
                        aspectClass="aspect-[16/10]"
                        roundedClass="rounded-[16px]"
                        travelPercent={4}
                        sizes="(max-width: 768px) 100vw, 31vw"
                      />
                    </Link>

                    <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                      <span>{post.category}</span>
                      <time dateTime={post.updatedAt}>
                        {formatDate(post.updatedAt)}
                      </time>
                    </div>

                    <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                      <Link
                        href={`/blog/${post.slug}`}
                        data-cursor="Read"
                        className="hover:underline underline-offset-4 decoration-1"
                      >
                        {post.shortTitle}
                      </Link>
                    </h3>

                    <p className="type-body text-[var(--muted)]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-stone)] flex items-center justify-between gap-3">
                    <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                      {author.name} · {post.readingTimeMinutes} min
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      data-cursor="Read"
                      className="inline-print-link inline-flex items-center gap-1 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] shrink-0"
                    >
                      <span>Read</span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Flat Two-Card Paper Pricing (Ivory Light #faf9f5 vs Manilla Featured #f5e3c7 — single Clay CTA)
 */
export function TwoFieldPricing() {
  const auditPlan = pricingTiers[0];
  const partnerPlan = pricingTiers[1];

  return (
    <section
      aria-labelledby="pricing-preview-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="pt-10 border-t border-[var(--color-stone)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[46ch]">
            <h2
              id="pricing-preview-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              Engagement models
            </h2>
            <p className="type-body text-[var(--muted)]">
              Flat monthly retainers and fixed-fee ads audits with 0% media spend markup—direct OpenAI Ads Manager billing stays on your card.
            </p>
          </div>
          <Link
            href="/pricing"
            className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[15px] font-medium text-[var(--color-slate-dark)] shrink-0"
          >
            <span>Compare all three tiers</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Ivory Light Card (#faf9f5, 24px radius, 1px stone border) */}
          <div className="lg:col-span-5 paper-card p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                {auditPlan.name}
              </h3>
              <p className="type-lead text-[var(--color-slate-dark)]">
                {auditPlan.tagline}
              </p>
              <p className="type-body text-[var(--muted)]">
                {auditPlan.includedSummary}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--color-stone)] flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.5rem,4.5vw,3.5rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                  {auditPlan.price}
                </span>
                <span className="type-small text-[var(--muted)]">
                  {auditPlan.period}
                </span>
              </div>
              <Button asChild variant="ink" size="default" data-cursor="Audit">
                <Link href={auditPlan.ctaHref}>{auditPlan.ctaLabel}</Link>
              </Button>
            </div>
          </div>

          {/* Manilla Featured Card (#f5e3c7, 24px radius, zero shadow — Single Clay CTA) */}
          <div className="lg:col-span-7 paper-card-manilla p-8 sm:p-10 flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                {partnerPlan.name}
              </h3>
              <p className="type-lead text-[var(--color-slate-dark)]">
                {partnerPlan.tagline}
              </p>
              <p className="type-body text-[var(--color-slate-dark)]">
                {partnerPlan.includedSummary}
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--color-slate-dark)]/15 flex flex-wrap items-end justify-between gap-6">
              <div className="flex items-baseline gap-2.5">
                <span className="font-[family-name:var(--font-editorial-serif)] text-[clamp(2.75rem,5vw,4rem)] leading-none tabular-nums text-[var(--color-slate-dark)]">
                  {partnerPlan.price}
                </span>
                <span className="type-small text-[var(--color-slate-dark)]">
                  {partnerPlan.period}
                </span>
              </div>
              <MagneticAction>
                <Button asChild variant="default" size="lg" data-cursor="Partner">
                  <Link href={partnerPlan.ctaHref}>{partnerPlan.ctaLabel}</Link>
                </Button>
              </MagneticAction>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OpenFaqTable() {
  return (
    <section aria-labelledby="faq-heading" className="w-full py-16 md:py-24">
      <div className="editorial-frame flex flex-col gap-10">
        <div className="pt-10 border-t border-[var(--color-stone)]">
          <h2
            id="faq-heading"
            className="type-display-serif text-[var(--color-slate-dark)]"
          >
            {homepageContent.faqs.heading}
          </h2>
        </div>

        <div className="flex flex-col">
          {homepageContent.faqs.items.map((item, idx) => (
            <RevealBlock
              key={item.question}
              delay={idx * 0.04}
              className="py-8 border-b border-[var(--color-stone)] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline"
            >
              <h3 className="lg:col-span-5 type-subheading-sans text-[var(--color-slate-dark)]">
                {item.question}
              </h3>
              <p className="lg:col-span-7 type-body text-[var(--color-slate-dark)] max-w-[54ch]">
                {item.answer}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EditorialCtaBand() {
  const portrait = mediaAssets[homepageContent.cta.portraitKey];

  return (
    <section aria-label="Start an engagement" className="w-full pt-8 pb-20 md:pb-28">
      <div className="editorial-frame">
        <div className="paper-card-manilla p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <p className="type-head text-[var(--color-slate-dark)] max-w-[34ch]">
              {homepageContent.cta.statementBefore}
              <Link href="/contact" className="inline-print-link">
                {homepageContent.cta.linkPhrase}
              </Link>
              {homepageContent.cta.statementAfter}
            </p>
            <div className="flex flex-col gap-1 type-small text-[var(--muted)]">
              <p>{homepageContent.cta.subline1}</p>
              <p>{homepageContent.cta.subline2}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <MagneticAction>
                <Button asChild variant="default" size="lg" data-cursor="Audit">
                  <Link href="/contact">Book an ads audit</Link>
                </Button>
              </MagneticAction>
              <Button asChild variant="ivory" size="default">
                <Link href="/tools">Try ads readiness grader</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <figure className="paper-card p-3 flex flex-col gap-3 w-52 sm:w-60">
              <div className="relative aspect-[3/4] w-full overflow-clip rounded-[16px]">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-2 pb-1 flex flex-col">
                <span className="font-[family-name:var(--font-editorial-sans)] text-[14px] font-semibold text-[var(--color-slate-dark)]">
                  Claire Callahan
                </span>
                <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] text-[var(--muted)]">
                  Managing Partner · Austin, TX
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
