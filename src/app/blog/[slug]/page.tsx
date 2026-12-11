import { notFound } from "next/navigation";
import Link from "next/link";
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
  const otherPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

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

      <article className="w-full bg-[var(--bg)] pb-24">
        {/* Editorial Article Masthead */}
        <header className="editorial-frame pt-10 sm:pt-14 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 type-small text-[var(--muted)]">
                <Link href="/" className="editorial-link hover:text-[var(--ink)]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog" className="editorial-link hover:text-[var(--ink)]">
                  Blog
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--ink)] font-medium">
                  {post.category}
                </span>
              </nav>

              <div className="flex flex-col gap-1 type-small text-[var(--muted)] pt-2">
                <p className="font-medium text-[var(--ink)]">{author.name}</p>
                <p>{author.role}</p>
                <p>
                  Published{" "}
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt)}
                  </time>
                </p>
                <p>
                  Last updated{" "}
                  <time dateTime={post.updatedAt}>
                    {formatDate(post.updatedAt)}
                  </time>{" "}
                  · {post.readingTimeMinutes} min read
                </p>
              </div>
            </div>

            <div className="lg:col-start-5 lg:col-span-8 flex flex-col gap-6">
              <h1 className="text-[clamp(2.1rem,4.5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[var(--ink)]">
                {post.title}
              </h1>
              <p className="type-lead max-w-[54ch] text-[var(--muted)]">
                {post.excerpt}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <ParallaxPhoto
              assetKey={post.coverImage}
              aspectClass="aspect-[16/9] md:aspect-[21/9]"
              priority
              travelPercent={4}
              sizes="100vw"
              showCaption
            />
          </div>
        </header>

        {/* Body Grid: Sticky TOC Left, Article Prose + TL;DR Right */}
        <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky TOC & Related Practice Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-8">
            <div className="bg-[var(--surface)] p-6 flex flex-col gap-4">
              <p className="type-small font-medium text-[var(--ink)]">
                In this guide
              </p>
              <ol className="flex flex-col gap-2.5 type-small text-[var(--muted)]">
                <li>
                  <a href="#tldr" className="editorial-link hover:text-[var(--ink)]">
                    Executive summary (TL;DR)
                  </a>
                </li>
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="editorial-link hover:text-[var(--ink)]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#article-faq" className="editorial-link hover:text-[var(--ink)]">
                    Common questions
                  </a>
                </li>
              </ol>
            </div>

            {relatedService ? (
              <div className="bg-[var(--ink)] text-[var(--bg)] p-6 flex flex-col gap-4">
                <p className="type-small text-[var(--field-dark-muted)]">
                  Related practice
                </p>
                <p className="type-lead font-medium leading-tight">
                  {relatedService.name}
                </p>
                <p className="type-small text-[var(--field-dark-muted)]">
                  {relatedService.summary}
                </p>
                <Button asChild size="default">
                  <Link href={`/services/${relatedService.slug}`}>
                    View {relatedService.shortName}
                  </Link>
                </Button>
              </div>
            ) : null}
          </aside>

          {/* Main Reading Column */}
          <div className="lg:col-start-5 lg:col-span-8 flex flex-col gap-12 max-w-[68ch]">
            {/* Answer-First TL;DR Block (GEO + ADHD scannable) */}
            <section
              id="tldr"
              aria-labelledby="tldr-heading"
              className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col gap-4 border-l-4 border-[var(--accent)]"
            >
              <h2
                id="tldr-heading"
                className="type-lead font-medium text-[var(--ink)]"
              >
                Summary (30-second readout)
              </h2>
              <ul className="flex flex-col gap-3 type-body text-[var(--ink)] list-disc pl-5">
                {post.tldr.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </section>

            {/* Long-Form Sections */}
            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex flex-col gap-5 scroll-mt-24"
              >
                <h2 className="text-[clamp(1.6rem,2.6vw,2.35rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="type-body text-[var(--ink)]">
                    {paragraph}
                  </p>
                ))}

                {section.bullets ? (
                  <ul className="flex flex-col gap-3 type-body text-[var(--ink)] list-disc pl-5">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}

                {section.table ? (
                  <div className="overflow-x-auto bg-[var(--surface)] p-4 sm:p-6 my-2">
                    <table className="w-full text-left border-collapse type-small">
                      <caption className="text-left font-medium text-[var(--muted)] pb-4">
                        {section.table.caption}
                      </caption>
                      <thead>
                        <tr className="bg-[var(--ink)] text-[var(--bg)]">
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="py-3 px-4 font-medium"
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
                            className={
                              rowIdx % 2 === 0
                                ? "bg-[var(--bg)] align-top"
                                : "bg-[var(--surface)] align-top"
                            }
                          >
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`py-3.5 px-4 ${
                                  cellIdx === 0
                                    ? "font-medium text-[var(--ink)]"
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
                  <div className="bg-[var(--ink)] text-[var(--bg)] my-2 overflow-hidden">
                    {section.codeBlock.filename ? (
                      <div className="bg-[var(--field-dark-surface)] px-5 py-2.5 type-small text-[var(--field-dark-muted)]">
                        {section.codeBlock.filename}
                      </div>
                    ) : null}
                    <pre className="p-5 overflow-x-auto text-[14px] leading-relaxed">
                      <code>{section.codeBlock.code}</code>
                    </pre>
                  </div>
                ) : null}

                {section.callout ? (
                  <blockquote className="bg-[var(--surface)] p-6 type-lead font-medium leading-snug text-[var(--ink)] border-l-4 border-[var(--ink)]">
                    {section.callout}
                  </blockquote>
                ) : null}
              </section>
            ))}

            {/* Article FAQs */}
            <section
              id="article-faq"
              className="flex flex-col gap-6 pt-6 scroll-mt-24"
            >
              <h2 className="text-[clamp(1.6rem,2.4vw,2.15rem)] font-medium text-[var(--ink)]">
                Questions readers ask
              </h2>
              <div className="flex flex-col gap-6">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-[var(--surface)] p-6 flex flex-col gap-2"
                  >
                    <h3 className="type-lead font-medium text-[var(--ink)]">
                      {faq.question}
                    </h3>
                    <p className="type-body text-[var(--muted)]">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Author Credentials Card (GEO Authority Signal) */}
            <section
              aria-label="About the author"
              className="bg-[var(--ink)] text-[var(--bg)] p-6 sm:p-8 flex flex-col gap-3"
            >
              <p className="type-small text-[var(--field-dark-muted)]">
                Written and reviewed by
              </p>
              <p className="type-lead font-medium">
                {author.name}: {author.role}
              </p>
              <p className="type-small text-[var(--field-dark-ink)]">
                {author.credentials}
              </p>
              <p className="type-small text-[var(--field-dark-muted)]">
                {author.bio}
              </p>
            </section>
          </div>
        </div>
      </article>

      {/* Further Reading */}
      <section className="w-full bg-[var(--surface)] py-16 md:py-24">
        <div className="editorial-frame flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="type-lead font-medium text-[var(--ink)]">
              More field studies
            </h2>
            <Link
              href="/blog"
              className="editorial-link type-small font-medium text-[var(--ink)]"
            >
              All articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="bg-[var(--bg)] p-6 flex flex-col justify-between gap-4 hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <span className="type-small opacity-75">{other.category}</span>
                  <h3 className="type-lead font-medium leading-tight">
                    {other.title}
                  </h3>
                </div>
                <span className="type-small tabular-nums opacity-75">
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
