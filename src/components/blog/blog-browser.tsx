"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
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
    <div className="flex flex-col gap-12">
      {/* Filter & Instant Search Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-[var(--surface)] p-5 sm:p-6">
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
                  "min-h-11 px-4 py-2 type-small font-medium transition-colors cursor-pointer",
                  active
                    ? "bg-[var(--ink)] text-[var(--bg)]"
                    : "bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5 relative">
          <Search
            size={18}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search GEO, llms.txt, RAG, ChatGPT Ads..."
            aria-label="Search blog articles"
            className="bg-[var(--bg)] pl-11"
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="type-small text-[var(--muted)] tabular-nums">
        Showing {filtered.length} of {blogPosts.length} field studies and engineering guides
      </p>

      {/* Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[var(--surface)] p-10 flex flex-col gap-4 items-start">
          <p className="type-lead text-[var(--ink)]">
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="editorial-link type-small font-medium text-[var(--accent)] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {filtered.map((post, idx) => {
            const author = getTeamMemberById(post.authorId);
            const isHeroSpan = idx === 0 && selectedCategory === "All" && !normalized;
            return (
              <article
                key={post.slug}
                className={cn(
                  "bg-[var(--surface)] flex flex-col justify-between",
                  isHeroSpan ? "md:col-span-2 lg:col-span-12" : "lg:col-span-6"
                )}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className={cn(
                    "group grid gap-0 h-full",
                    isHeroSpan ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
                  )}
                >
                  <div className={isHeroSpan ? "lg:col-span-6" : ""}>
                    <ParallaxPhoto
                      assetKey={post.coverImage}
                      aspectClass={isHeroSpan ? "aspect-[16/10] lg:h-full" : "aspect-[16/10]"}
                      className={isHeroSpan ? "h-full" : ""}
                      travelPercent={4}
                      sizes={isHeroSpan ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 48vw"}
                    />
                  </div>
                  <div
                    className={cn(
                      "p-6 sm:p-8 flex flex-col justify-between gap-6",
                      isHeroSpan ? "lg:col-span-6" : ""
                    )}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 type-small text-[var(--muted)]">
                        <span className="font-medium text-[var(--accent)]">
                          {post.category}
                        </span>
                        <time dateTime={post.updatedAt}>
                          Updated {formatDate(post.updatedAt)}
                        </time>
                      </div>
                      <h2 className="text-[clamp(1.4rem,2.2vw,2.1rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {post.title}
                      </h2>
                      <p className="type-body text-[var(--muted)]">
                        {post.excerpt}
                      </p>
                      <p className="type-small bg-[var(--bg)] p-3.5 text-[var(--ink)] mt-1">
                        <span className="font-medium">Key finding: </span>
                        {post.tldr[0]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 type-small text-[var(--muted)] pt-2">
                      <span>
                        <strong className="font-medium text-[var(--ink)]">
                          {author.name}
                        </strong>{" "}
                        · {author.city}
                      </span>
                      <span className="tabular-nums shrink-0">
                        {post.readingTimeMinutes} min read
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
