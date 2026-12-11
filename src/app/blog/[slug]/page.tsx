import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { getTeamMemberById } from "@/data/team";
import { getServiceBySlug } from "@/data/services";
import { mediaAssets } from "@/data/media";
import { formatDate } from "@/lib/utils";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { ParallaxPhoto } from "@/components/motion/primitives";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const author = getTeamMemberById(post.authorId);

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: mediaAssets[post.coverImage].src,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [author.name],
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const author = getTeamMemberById(post.authorId);
  const relatedService = getServiceBySlug(post.relatedServiceSlug);
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.shortTitle, path: `/blog/${post.slug}` },
          ]),
          blogPostingJsonLd({
            title: post.title,
            description: post.excerpt,
            path: `/blog/${post.slug}`,
            image: mediaAssets[post.coverImage].src,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            authorName: author.name,
            authorRole: author.role,
            category: post.category,
            keywords: post.keywords,
          }),
          faqJsonLd(post.faqs),
        ]}
      />

      <article className="w-full pb-20">
        <header className="editorial-frame pt-12 sm:pt-16 pb-12">
          <div className="flex flex-col gap-8 pb-10 border-b border-[var(--color-stone)]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]"
            >
              <Link
                href="/"
                className="editorial-link hover:text-[var(--color-slate-dark)]"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/blog"
                className="editorial-link hover:text-[var(--color-slate-dark)]"
              >
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--color-slate-dark)] font-medium">
                {post.category}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 flex flex-col gap-5">
                <h1 className="type-display-serif text-[var(--color-slate-dark)]">
                  {post.title}
                </h1>
                <p className="type-lead max-w-[54ch] text-[var(--muted)]">
                  {post.excerpt}
                </p>
              </div>

              <div className="lg:col-span-4 paper-card p-6 flex flex-col gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                <p className="font-semibold text-[var(--color-slate-dark)]">
                  {author.name}
                </p>
                <p>{author.role}</p>
                <p className="pt-2">
                  Published{" "}
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                </p>
                <p>
                  Updated{" "}
                  <time dateTime={post.updatedAt}>
                    {formatDate(post.updatedAt)}
                  </time>{" "}
                  · {post.readingTimeMinutes} min read
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[24px] overflow-clip border border-[var(--color-stone)] bg-[var(--color-ivory-light)]">
            <ParallaxPhoto
              assetKey={post.coverImage}
              aspectClass="aspect-[16/9] md:aspect-[21/9]"
              priority
              travelPercent={4}
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </header>

        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky TOC Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
            <div className="paper-card p-6 flex flex-col gap-4">
              <p className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-semibold text-[var(--color-slate-dark)]">
                In this guide
              </p>
              <ol className="flex flex-col gap-2.5 type-small text-[var(--muted)]">
                <li>
                  <a
                    href="#tldr"
                    className="editorial-link hover:text-[var(--color-slate-dark)]"
                  >
                    Executive summary (TL;DR)
                  </a>
                </li>
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="editorial-link hover:text-[var(--color-slate-dark)]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#article-faq"
                    className="editorial-link hover:text-[var(--color-slate-dark)]"
                  >
                    Common questions
                  </a>
                </li>
              </ol>
            </div>

            {relatedService ? (
              <div className="paper-card-oat p-6 flex flex-col gap-4">
                <p className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold text-[var(--muted)]">
                  Related practice
                </p>
                <p className="type-subheading-sans text-[var(--color-slate-dark)]">
                  {relatedService.name}
                </p>
                <p className="type-small text-[var(--color-slate-dark)]">
                  {relatedService.summary}
                </p>
                <Button asChild variant="ivory" size="sm" className="w-fit">
                  <Link href={`/services/${relatedService.slug}`}>
                    View {relatedService.shortName}
                  </Link>
                </Button>
              </div>
            ) : null}
          </aside>

          {/* Main Serif Reading Column */}
          <div className="lg:col-span-8 flex flex-col gap-12 max-w-[66ch]">
            <section
              id="tldr"
              aria-labelledby="tldr-heading"
              className="paper-card-manilla p-6 sm:p-8 flex flex-col gap-4"
            >
              <h2
                id="tldr-heading"
                className="type-subheading-sans text-[var(--color-slate-dark)]"
              >
                Summary (30-second readout)
              </h2>
              <ul className="flex flex-col gap-3 type-body text-[var(--color-slate-dark)] list-disc pl-5">
                {post.tldr.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </section>

            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex flex-col gap-5 scroll-mt-24"
              >
                <h2 className="type-head text-[var(--color-slate-dark)]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="type-body text-[var(--color-slate-dark)]"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets ? (
                  <ul className="flex flex-col gap-3 type-body text-[var(--color-slate-dark)] list-disc pl-5">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.table ? (
                  <div className="overflow-x-auto paper-card p-5 sm:p-6 my-2">
                    <table className="w-full text-left border-collapse type-small">
                      <caption className="text-left font-medium text-[var(--muted)] pb-4">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr className="border-b border-[var(--color-slate-dark)]">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="py-3 pr-4 font-semibold text-[var(--color-slate-dark)]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIdx) => (
                          <tr
                            key={rowIdx}
                            className="border-b border-[var(--color-stone)] last:border-b-0 align-top"
                          >
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`py-3.5 pr-4 ${
                                  cellIdx === 0
                                    ? "font-medium text-[var(--color-slate-dark)]"
                                    : "text-[var(--muted)]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {section.codeBlock ? (
                  <div className="rounded-[18px] bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)] my-2 overflow-hidden">
                    {section.codeBlock.filename ? (
                      <div className="border-b border-[var(--color-slate-medium)] px-5 py-3 type-small text-[var(--color-cloud-medium)]">
                        {section.codeBlock.filename}
                      </div>
                    ) : null}
                    <pre className="p-5 overflow-x-auto text-[14px] leading-relaxed">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                ) : null}

                {section.callout ? (
                  <blockquote className="paper-card-oat p-6 sm:p-7 type-lead text-[var(--color-slate-dark)]">
                    {section.callout}
                  </blockquote>
                ) : null}
              </section>
            ))}

            <section
              id="article-faq"
              className="flex flex-col gap-6 pt-6 scroll-mt-24"
            >
              <h2 className="type-head text-[var(--color-slate-dark)]">
                Questions readers ask
              </h2>
              <div className="flex flex-col gap-5">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="paper-card p-6 flex flex-col gap-2"
                  >
                    <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                      {faq.question}
                    </h3>
                    <p className="type-body text-[var(--muted)]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-label="About the author"
              className="paper-card-oat p-6 sm:p-8 flex flex-col gap-3"
            >
              <p className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-semibold text-[var(--muted)]">
                Written and reviewed by
              </p>
              <p className="type-subheading-sans text-[var(--color-slate-dark)]">
                {author.name}: {author.role}
              </p>
              <p className="type-small text-[var(--color-slate-dark)]">
                {author.credentials}
              </p>
              <p className="type-small text-[var(--muted)]">{author.bio}</p>
            </section>
          </div>
        </div>
      </article>

      <section className="w-full pb-24">
        <div className="editorial-frame pt-12 border-t border-[var(--color-stone)] flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="type-subheading-sans text-[var(--color-slate-dark)]">
              More field studies
            </h2>
            <Link
              href="/blog"
              className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)]"
            >
              <span>All articles</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="paper-card p-6 flex flex-col justify-between gap-4 hover:bg-[var(--color-oat-warm)]/45 transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] text-[var(--muted)]">
                    {other.category}
                  </span>
                  <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                    {other.title}
                  </h3>
                </div>
                <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] tabular-nums text-[var(--muted)]">
                  {other.readingTimeMinutes} min read
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
