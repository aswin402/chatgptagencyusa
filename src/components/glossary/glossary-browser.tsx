"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { glossaryTerms, type GlossaryTerm } from "@/data/glossary";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/form-controls";

const categories = [
  "All",
  "OpenAI Ads Manager",
  "Creative & Feeds",
  "Tracking & Attribution",
  "Paid + Organic GEO",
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
      <div className="paper-card-oat p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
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

        <div className="lg:col-span-4 relative">
          <Search
            size={16}
            aria-hidden="true"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter 20 definitions..."
            aria-label="Search glossary terms"
            className="pl-11"
          />
        </div>
      </div>

      <p className="type-small text-[var(--muted)] tabular-nums">
        {filtered.length} of {glossaryTerms.length} reference definitions
      </p>

      <dl className="flex flex-col gap-5">
        {filtered.map((item) => (
          <div
            key={item.slug}
            id={item.slug}
            className="scroll-mt-24 paper-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <dt className="lg:col-span-4 flex flex-col gap-1.5">
              <span className="font-[family-name:var(--font-editorial-sans)] text-[12px] font-medium text-[var(--muted)]">
                {item.category}
              </span>
              <span className="type-subheading-sans text-[var(--color-slate-dark)]">
                {item.term}
                {item.acronym ? ` (${item.acronym})` : ""}
              </span>
            </dt>

            <dd className="lg:col-span-8 flex flex-col gap-4">
              <p className="type-body text-[var(--color-slate-dark)]">
                {item.definition}
              </p>
              <p className="type-small rounded-[14px] bg-[var(--color-ivory-medium)] p-4 text-[var(--color-slate-dark)]">
                <strong className="font-semibold">Why it matters: </strong>
                {item.whyItMatters}
              </p>
              {item.relatedHref && item.relatedLabel ? (
                <Link
                  href={item.relatedHref}
                  className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] w-fit"
                >
                  <span>{item.relatedLabel}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
