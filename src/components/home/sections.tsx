import Image from "next/image";
import Link from "next/link";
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
  ParallaxPhoto,
  RevealBlock,
  RollingFigure,
} from "@/components/motion/primitives";
import { GeoReadinessWidget } from "@/components/tools/geo-readiness-widget";

export function IntroEditorial() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="editorial-frame flex flex-col gap-10 md:gap-12">
        {/* Top Editorial Row: Bold Heading on Left, Opening Ink-Fill Statement on the 42% Axis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 id="intro-heading" className="type-head text-[var(--ink)]">
              {homepageContent.intro.heading}
            </h2>
          </div>

          <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-5">
            <InkFillStatement
              text={homepageContent.intro.statement}
              className="type-lead max-w-[46ch]"
            />
            <p className="type-body max-w-[56ch] text-[var(--muted)]">
              {homepageContent.intro.body}
            </p>
          </div>
        </div>

        {/* Bottom Balanced Editorial Grid: Full-Width Column Photo + Ink Note Left, 3-Row Shift Matrix Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-0 bg-[var(--ink)] text-[var(--bg)]">
            <ParallaxPhoto
              assetKey={homepageContent.intro.imageKey}
              aspectClass="aspect-[4/3]"
              travelPercent={6}
              sizes="(max-width: 1024px) 100vw, 42vw"
              cursorLabel="Inspect"
            />
            <div className="p-6 sm:p-8 flex flex-col gap-3">
              <p className="type-small font-medium text-[var(--bg)]">
                Austin, TX &amp; New York, NY
              </p>
              <p className="type-small text-[var(--field-dark-muted)] max-w-[42ch]">
                {homepageContent.intro.sideNote}
              </p>
            </div>
          </div>

          <div className="lg:col-start-6 lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3 flex-1">
              {homepageContent.intro.shifts.map((shift, idx) => (
                <RevealBlock
                  key={shift.stage}
                  delay={idx * 0.07}
                  className="bg-[var(--surface)] p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline flex-1"
                >
                  <div className="sm:col-span-3">
                    <h3 className="type-body font-medium text-[var(--accent)]">
                      {shift.stage}
                    </h3>
                  </div>
                  <div className="sm:col-span-4 flex flex-col gap-1">
                    <span className="type-small text-[var(--muted)]">
                      Before: {shift.before}
                    </span>
                  </div>
                  <div className="sm:col-span-5 flex flex-col gap-1">
                    <p className="type-small font-medium text-[var(--ink)]">
                      Now: {shift.after}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>

            <div className="bg-[var(--surface)] px-6 py-5 sm:px-7 flex flex-wrap items-center justify-between gap-4">
              <p className="type-small text-[var(--muted)]">
                Backed by live server-log audits and weekly multi-engine prompt evaluations.
              </p>
              <Link
                href={homepageContent.intro.studyLinkHref}
                data-cursor="Read"
                className="editorial-link type-small font-medium text-[var(--accent)] shrink-0"
              >
                {homepageContent.intro.studyLinkLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ComparisonShowcase() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="w-full bg-[var(--surface)] pt-20 md:pt-28 overflow-clip"
    >
      <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5">
          <h2 id="comparison-heading" className="type-head text-[var(--ink)]">
            {homepageContent.showcase.heading}
          </h2>
        </div>
        <div className="lg:col-start-6 lg:col-span-7">
          <p className="type-body max-w-[58ch] text-[var(--ink)]">
            {homepageContent.showcase.paragraph}
          </p>
        </div>
      </div>

      {/* Giant cropped side-by-side specimens (captions sit cleanly below/inside without acting as eyebrows) */}
      <div className="editorial-frame mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end">
        <RevealBlock className="md:col-span-5 flex flex-col gap-4 overflow-clip">
          <div className="h-[22svh] sm:h-[26svh] md:h-[32svh] overflow-clip">
            <span
              aria-hidden="true"
              className="block text-[clamp(10rem,25vw,22rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums text-[var(--muted)] select-none"
            >
              {homepageContent.showcase.leftSpecimen}
            </span>
          </div>
          <p className="type-small font-medium text-[var(--muted)] pb-6">
            {homepageContent.showcase.leftCaption}
          </p>
        </RevealBlock>

        <RevealBlock
          delay={0.1}
          className="md:col-start-6 md:col-span-7 flex flex-col gap-4 overflow-clip bg-[var(--ink)] md:bg-transparent px-6 pt-6 md:p-0 text-[var(--bg)] md:text-[var(--ink)]"
        >
          <div className="h-[22svh] sm:h-[26svh] md:h-[32svh] overflow-clip">
            <span
              aria-hidden="true"
              className="block text-[clamp(10rem,25vw,22rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums text-[var(--bg)] md:text-[var(--ink)] select-none"
            >
              {homepageContent.showcase.rightSpecimen}
            </span>
          </div>
          <p className="type-small font-medium text-[var(--field-dark-ink)] md:text-[var(--accent)] pb-6">
            {homepageContent.showcase.rightCaption}
          </p>
        </RevealBlock>
      </div>
    </section>
  );
}

export function ServicesEditorialIndex() {
  return (
    <section
      aria-labelledby="services-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="editorial-frame flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-5">
            <h2 id="services-heading" className="type-head text-[var(--ink)]">
              Five practices, one stack
            </h2>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="type-body max-w-[48ch] text-[var(--muted)]">
              Every service is delivered by US engineers and search researchers who write production code, not slide decks.
            </p>
            <Link
              href="/services"
              className="editorial-link type-small font-medium text-[var(--ink)] shrink-0"
            >
              Explore all services
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {services.map((service, index) => (
            <RevealBlock key={service.slug} delay={index * 0.05}>
              <Link
                href={`/services/${service.slug}`}
                data-cursor="Explore"
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-baseline bg-[var(--surface)] px-6 py-7 sm:px-8 sm:py-8 transition-colors duration-200 hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <div className="lg:col-span-4 flex flex-col gap-1">
                  <span className="type-lead font-medium">{service.name}</span>
                  <span className="type-small text-[var(--muted)] group-hover:text-[var(--field-dark-muted)]">
                    {service.serviceType}
                  </span>
                </div>

                <p className="lg:col-span-5 type-body text-[var(--ink)] group-hover:text-[var(--field-dark-ink)]">
                  {service.summary}
                </p>

                <div className="lg:col-span-3 flex flex-row lg:flex-col justify-between lg:items-end gap-1 type-small">
                  <span className="font-medium tabular-nums">
                    {service.startingPrice}
                  </span>
                  <span className="text-[var(--muted)] group-hover:text-[var(--field-dark-muted)]">
                    {service.typicalTimeline}
                  </span>
                </div>
              </Link>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveGraderSection() {
  return (
    <section
      aria-labelledby="live-grader-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-28"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-5">
            <h2 id="live-grader-heading" className="type-head text-[var(--ink)]">
              Check your site now
            </h2>
          </div>
          <div className="lg:col-start-6 lg:col-span-7">
            <p className="type-body max-w-[52ch] text-[var(--muted)]">
              Before booking a discovery call, score your site against the five retrieval gates OAI-SearchBot and PerplexityBot evaluate first.
            </p>
          </div>
        </div>
        <GeoReadinessWidget compact />
      </div>
    </section>
  );
}

export function ProcessStaircase() {
  const columnStarts = [
    "lg:col-start-1 lg:col-span-6",
    "lg:col-start-3 lg:col-span-6",
    "lg:col-start-5 lg:col-span-6",
    "lg:col-start-7 lg:col-span-6",
  ];
  const mobileIndents = ["pl-0", "pl-3 sm:pl-8", "pl-6 sm:pl-14", "pl-9 sm:pl-20"];

  return (
    <section
      aria-labelledby="process-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-32"
    >
      <div className="editorial-frame">
        {/* First staircase line serves directly as the section heading (zero small eyebrow above) */}
        <ol className="flex flex-col gap-10 md:gap-14">
          {homepageContent.process.stages.map((stage, idx) => (
            <li key={stage.line} className="grid grid-cols-1 lg:grid-cols-12">
              <RevealBlock
                delay={idx * 0.08}
                className={`${columnStarts[idx]} ${mobileIndents[idx]} lg:pl-0 flex flex-col gap-3`}
              >
                {idx === 0 ? (
                  <h2 id="process-heading" className="type-head text-[var(--ink)]">
                    {stage.line}
                  </h2>
                ) : (
                  <p
                    className={`type-head ${
                      stage.accent ? "text-[var(--accent)]" : "text-[var(--ink)]"
                    }`}
                  >
                    {stage.line}
                  </p>
                )}
                <p className="type-body max-w-[38ch] text-[var(--muted)]">
                  {stage.detail}
                </p>
              </RevealBlock>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StatsLedger() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
          <h2 id="stats-heading" className="type-head">
            <span className="block text-[var(--muted)]">
              {homepageContent.stats.headingLine1}
            </span>
            <span className="block text-[var(--ink)]">
              {homepageContent.stats.headingLine2}
            </span>
          </h2>
          <p className="type-small max-w-[34ch] text-[var(--muted)]">
            {homepageContent.stats.footnote}
          </p>
        </div>

        {/* Decimal-Aligned Figures Stack */}
        <div className="lg:col-start-6 lg:col-span-7 flex flex-col gap-8 md:gap-10">
          {homepageContent.stats.rows.map((row, idx) => (
            <RevealBlock
              key={row.caption}
              delay={idx * 0.06}
              className="grid grid-cols-[minmax(4.5rem,auto)_minmax(2.4rem,auto)_1fr] sm:grid-cols-[7.5rem_4.5rem_1fr] items-baseline gap-x-1 sm:gap-x-3"
            >
              <div className="text-right type-display text-[var(--ink)]">
                <RollingFigure value={row.whole} />
              </div>
              <div className="text-left type-display text-[var(--accent)]">
                {row.decimal ? <RollingFigure value={row.decimal} /> : null}
              </div>
              <p className="col-span-3 sm:col-span-1 mt-2 sm:mt-0 type-small text-[var(--muted)] max-w-[34ch] leading-snug">
                {row.caption}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogEditorialPreview() {
  const featured = getFeaturedBlogPosts();

  return (
    <section
      aria-labelledby="research-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-32"
    >
      <div className="editorial-frame flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-5">
            <h2 id="research-heading" className="type-head text-[var(--ink)]">
              Field research &amp; guides
            </h2>
          </div>
          <div className="lg:col-start-6 lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="type-body max-w-[48ch] text-[var(--muted)]">
              Long-form engineering and GEO guides written by our practice leads, complete with code blocks, tables, and testable benchmarks.
            </p>
            <Link
              href="/blog"
              className="editorial-link type-small font-medium text-[var(--ink)] shrink-0"
            >
              Read all 8 articles
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {featured.map((post, idx) => {
            const author = getTeamMemberById(post.authorId);
            const isLead = idx === 0;
            return (
              <RevealBlock
                key={post.slug}
                delay={idx * 0.08}
                className={isLead ? "lg:col-span-6" : "lg:col-span-3"}
              >
                <article className="h-full flex flex-col justify-between bg-[var(--bg)]">
                  <Link href={`/blog/${post.slug}`} data-cursor="Read" className="group block">
                    <ParallaxPhoto
                      assetKey={post.coverImage}
                      aspectClass={isLead ? "aspect-[16/10]" : "aspect-[4/3]"}
                      travelPercent={5}
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 100vw, 25vw"
                      }
                    />
                    <div className="p-6 flex flex-col gap-3">
                      <h3 className="type-lead font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {post.shortTitle}
                      </h3>
                      <p className="type-small text-[var(--muted)] leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 type-small text-[var(--muted)] pt-1">
                        <span>{post.category}</span>
                        <time dateTime={post.updatedAt}>
                          {formatDate(post.updatedAt)}
                        </time>
                      </div>
                    </div>
                  </Link>
                  <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3 type-small text-[var(--muted)]">
                    <span className="font-medium text-[var(--ink)]">
                      {author.name}
                    </span>
                    <span className="tabular-nums">
                      {post.readingTimeMinutes} min read
                    </span>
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

export function TwoFieldPricing() {
  const auditPlan = pricingTiers[0];
  const partnerPlan = pricingTiers[1];

  return (
    <section aria-label="Primary engagement pricing" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Field (5 cols): Archival Stone Surface */}
        <div className="order-2 lg:order-1 lg:col-span-5 bg-[var(--surface)] text-[var(--ink)] min-h-[64svh] lg:min-h-[82svh] p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-5">
            <h2 className="type-head text-[var(--ink)]">{auditPlan.name}</h2>
            <p className="type-lead max-w-[26ch] text-[var(--ink)]">
              {auditPlan.tagline}
            </p>
            <p className="type-body max-w-[40ch] text-[var(--muted)] pt-2">
              {auditPlan.includedSummary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex items-baseline gap-3">
              <span className="type-display tabular-nums text-[var(--ink)]">
                {auditPlan.price}
              </span>
              <span className="type-small text-[var(--muted)]">
                {auditPlan.period}
              </span>
            </div>
            <Button asChild variant="ink" size="lg" data-cursor="Audit">
              <Link href={auditPlan.ctaHref}>{auditPlan.ctaLabel}</Link>
            </Button>
          </div>
        </div>

        {/* Right Field (7 cols): Solid Oxblood Print Red Field */}
        <div className="order-1 lg:order-2 lg:col-span-7 bg-[var(--accent)] text-[var(--accent-ink)] min-h-[68svh] lg:min-h-[82svh] p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-5">
            <h2 className="type-head text-[var(--accent-ink)]">
              {partnerPlan.name}
            </h2>
            <p className="type-lead max-w-[30ch] text-[var(--accent-ink)]">
              {partnerPlan.tagline}
            </p>
            <p className="type-body max-w-[48ch] text-[var(--accent-ink)]/90 pt-2">
              {partnerPlan.includedSummary}
            </p>
            <Link
              href="/pricing"
              className="editorial-link type-small font-medium text-[var(--accent-ink)] w-fit pt-2"
            >
              Compare all three engagement models &amp; Enterprise RAG pricing
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="flex items-baseline gap-3">
              <span className="type-display tabular-nums text-[var(--accent-ink)]">
                {partnerPlan.price}
              </span>
              <span className="type-small text-[var(--accent-ink)]/90">
                {partnerPlan.period}
              </span>
            </div>
            <Button asChild variant="paper" size="lg" data-cursor="Partner">
              <Link href={partnerPlan.ctaHref}>{partnerPlan.ctaLabel}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OpenFaqTable() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="editorial-frame flex flex-col gap-14 md:gap-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6">
            <h2 id="faq-heading" className="type-head text-[var(--muted)]">
              {homepageContent.faqs.heading}
            </h2>
          </div>
        </div>

        {/* Every answer stays open for direct scannability */}
        <div className="flex flex-col gap-12 md:gap-16">
          {homepageContent.faqs.items.map((item, idx) => (
            <RevealBlock
              key={item.question}
              delay={idx * 0.04}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
            >
              <h3 className="lg:col-span-6 type-lead font-medium text-[var(--ink)]">
                {item.question}
              </h3>
              <p className="lg:col-start-8 lg:col-span-5 type-body max-w-[44ch] text-[var(--ink)]">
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
    <section aria-label="Start an engagement" className="w-full">
      {/* Gutterless 3-Photo Edge-to-Edge Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-0 w-full">
        {homepageContent.cta.stripImages.map((imgKey, idx) => {
          const asset = mediaAssets[imgKey];
          return (
            <div
              key={imgKey}
              className={`relative h-[30svh] md:h-[38svh] overflow-clip bg-[var(--ink)] ${
                idx === 0 ? "col-span-2 md:col-span-1" : "col-span-1"
              }`}
            >
              <Image
                src={asset.src}
                alt={asset.alt}
                fill
                sizes="(max-width: 768px) 100vw, 34vw"
                className="object-cover photo-archival"
              />
            </div>
          );
        })}
      </div>

      {/* Directly Beneath: Flat Mineral Field with Underlined Action + Partner Portrait */}
      <div className="w-full bg-[var(--surface)] text-[var(--ink)] py-14 md:py-20">
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <p className="type-lead font-medium max-w-[40ch] text-[var(--ink)]">
              {homepageContent.cta.statementBefore}
              <Link
                href="/contact"
                className="text-[var(--accent)] underline decoration-4 underline-offset-[6px] hover:text-[var(--ink)] transition-colors"
              >
                {homepageContent.cta.linkPhrase}
              </Link>
              {homepageContent.cta.statementAfter}
            </p>
            <div className="flex flex-col gap-1 type-small text-[var(--muted)]">
              <p>{homepageContent.cta.subline1}</p>
              <p>{homepageContent.cta.subline2}</p>
            </div>
          </div>

          <div className="lg:col-start-11 lg:col-span-2 flex items-end justify-end">
            <figure className="flex flex-col items-end gap-2">
              <div className="relative w-28 sm:w-36 aspect-[3/4] overflow-clip bg-[var(--ink)]">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  sizes="150px"
                  className="object-cover photo-archival"
                />
              </div>
              <figcaption className="type-small text-[var(--muted)] text-right">
                Claire Callahan
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
