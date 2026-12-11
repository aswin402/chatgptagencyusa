"use client";

import * as React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { glossaryTerms, type GlossaryTerm } from "@/data/glossary";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/form-controls";

const categories = [
  "All",
  "AI Search & GEO",
  "Crawlers & Schema",
  "OpenAI Engineering",
  "ChatGPT Ads",
] as const;

export function GlossaryBrowser() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<(typeof categories)[number]>("All");
  const [query, setQuery] = React.useState("");

  const normalized = query.trim().toLowerCase();

  const filtered: GlossaryTerm[] = React.useMemo(() => {
    return glossaryTerms.filter((item) => {
      const catMatch =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!normalized) return true;
      return (
        item.term.toLowerCase().includes(normalized) ||
        (item.acronym && item.acronym.toLowerCase().includes(normalized)) ||
        item.definition.toLowerCase().includes(normalized) ||
        item.whyItMatters.toLowerCase().includes(normalized)
      );
    });
  }, [selectedCategory, normalized]);

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[var(--surface)] p-5 sm:p-6">
        <div
          className="lg:col-span-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter glossary by category"
        >
          {categories.map((cat) => {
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

        <div className="lg:col-span-4 relative">
          <Search
            size={18}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter 20 definitions..."
            aria-label="Search glossary terms"
            className="bg-[var(--bg)] pl-11"
          />
        </div>
      </div>

      <p className="type-small text-[var(--muted)] tabular-nums">
        {filtered.length} of {glossaryTerms.length} reference definitions
      </p>

      <dl className="flex flex-col gap-6">
        {filtered.map((item) => (
          <div
            key={item.slug}
            id={item.slug}
            className="scroll-mt-24 bg-[var(--surface)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <dt className="lg:col-span-4 flex flex-col gap-1.5">
              <span className="type-small text-[var(--accent)] font-medium">
                {item.category}
              </span>
              <span className="text-[clamp(1.35rem,2vw,1.8rem)] font-medium leading-tight tracking-[-0.025em] text-[var(--ink)]">
                {item.term}
                {item.acronym ? ` (${item.acronym})` : ""}
              </span>
            </dt>

            <dd className="lg:col-start-5 lg:col-span-8 flex flex-col gap-4">
              <p className="type-body text-[var(--ink)]">{item.definition}</p>
              <p className="type-small text-[var(--muted)] bg-[var(--bg)] p-4">
                <strong className="font-medium text-[var(--ink)]">
                  Why it matters:{" "}
                </strong>
                {item.whyItMatters}
              </p>
              {item.relatedHref && item.relatedLabel ? (
                <Link
                  href={item.relatedHref}
                  className="editorial-link type-small font-medium text-[var(--accent)] w-fit"
                >
                  {item.relatedLabel}
                </Link>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
