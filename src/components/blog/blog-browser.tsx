"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import {
  blogCategories,
  blogPosts,
  type BlogCategory,
} from "@/data/blog";
import { getTeamMemberById } from "@/data/team";
import { cn, formatDate } from "@/lib/utils";
import { Input } from "@/components/ui/form-controls";
import { ParallaxPhoto } from "@/components/motion/primitives";

export function BlogBrowser() {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | BlogCategory
  >("All");
  const [query, setQuery] = React.useState("");

  const normalized = query.trim().toLowerCase();

  const filtered = React.useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!normalized) return true;
      return (
        post.title.toLowerCase().includes(normalized) ||
        post.excerpt.toLowerCase().includes(normalized) ||
        post.keywords.some((k) => k.toLowerCase().includes(normalized)) ||
        post.tldr.some((t) => t.toLowerCase().includes(normalized))
      );
    });
  }, [selectedCategory, normalized]);

  return (
    <div className="flex flex-col gap-10">
      <div className="paper-card-oat p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div
          className="lg:col-span-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter articles by topic"
        >
          {(["All", ...blogCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={cn(
                  "min-h-10 rounded-[10px] px-4 py-2 font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)]"
                    : "bg-[var(--color-ivory-light)] text-[var(--muted)] border border-[var(--color-stone)] hover:text-[var(--color-slate-dark)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 relative">
          <Search
            size={16}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Context Hints, CAPI, Shopping Feeds, CPC..."
            aria-label="Search blog articles"
            className="pl-11"
          />
        </div>
      </div>

      <p className="type-small text-[var(--muted)] tabular-nums">
        Showing {filtered.length} of {blogPosts.length} field studies and engineering guides
      </p>

      {filtered.length === 0 ? (
        <div className="paper-card p-10 flex flex-col gap-4 items-start">
          <p className="type-lead text-[var(--color-slate-dark)]">
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="inline-print-link type-small font-medium text-[var(--color-slate-dark)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post, idx) => {
            const author = getTeamMemberById(post.authorId);
            const isLead = idx === 0 && selectedCategory === "All" && !normalized;
            return (
              <article
                key={post.slug}
                className={cn(
                  isLead
                    ? "paper-card-manilla md:col-span-2 lg:col-span-3 p-6 sm:p-10"
                    : "paper-card p-6 sm:p-7",
                  "flex flex-col justify-between gap-6"
                )}
              >
                <div
                  className={cn(
                    "grid gap-6 items-center",
                    isLead ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
                  )}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    data-cursor="Read"
                    className={cn("block", isLead && "lg:col-span-6")}
                  >
                    <ParallaxPhoto
                      assetKey={post.coverImage}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-[18px]"
                      travelPercent={4}
                      sizes={
                        isLead
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 100vw, 31vw"
                      }
                    />
                  </Link>

                  <div
                    className={cn(
                      "flex flex-col gap-3",
                      isLead && "lg:col-span-6"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-editorial-sans)] text-[12px] text-[var(--muted)]">
                      <span className="font-semibold text-[var(--color-slate-dark)]">
                        {post.category}
                      </span>
                      <time dateTime={post.updatedAt}>
                        Updated {formatDate(post.updatedAt)}
                      </time>
                    </div>

                    <h2
                      className={cn(
                        isLead ? "type-head" : "type-subheading-sans",
                        "text-[var(--color-slate-dark)]"
                      )}
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        data-cursor="Read"
                        className="hover:underline underline-offset-4 decoration-1"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="type-body text-[var(--muted)]">
                      {post.excerpt}
                    </p>

                    {isLead ? (
                      <p className="type-small rounded-[14px] bg-[var(--color-ivory-light)] p-4 text-[var(--color-slate-dark)]">
                        <strong className="font-semibold">Key finding: </strong>
                        {post.tldr[0]}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-stone)]/80 flex items-center justify-between gap-4">
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                    <strong className="font-medium text-[var(--color-slate-dark)]">
                      {author.name}
                    </strong>{" "}
                    · {post.readingTimeMinutes} min read
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    data-cursor="Read"
                    className="inline-print-link inline-flex items-center gap-1 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] shrink-0"
                  >
                    <span>Read study</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
