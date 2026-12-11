"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/data/work";
import { cn } from "@/lib/utils";
import { ParallaxPhoto, RevealBlock } from "@/components/motion/primitives";

const filters = ["All", "ChatGPT Ads", "Shopping Feeds", "Paid + GEO"] as const;
type FilterOption = (typeof filters)[number];

export function WorkStripsSection() {
  const [activeFilter, setActiveFilter] = React.useState<FilterOption>("All");

  const visibleStudies: CaseStudy[] =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  return (
    <section
      aria-labelledby="work-section-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="pt-10 border-t border-[var(--color-stone)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[48ch]">
            <h2
              id="work-section-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              Selected blueprints
            </h2>
            <p className="type-body text-[var(--muted)]">
              Modeled US engagement blueprints documenting our Context Hint architecture, shopping feeds, CAPI tracking, and ROAS math.
            </p>
          </div>

          <nav
            aria-label="Filter case blueprints by discipline"
            className="flex flex-wrap items-center gap-2 rounded-[14px] bg-[var(--color-oat-warm)] p-1.5 w-fit"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={cn(
                    "relative px-4 py-2 rounded-[10px] font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "text-[var(--color-slate-dark)]"
                      : "text-[var(--muted)] hover:text-[var(--color-slate-dark)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-[10px] bg-[var(--color-ivory-light)]"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ) : null}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleStudies.map((study, index) => (
            <RevealBlock key={study.slug} delay={index * 0.06}>
              <article className="paper-card h-full overflow-clip flex flex-col justify-between">
                <Link
                  href={`/work/${study.slug}`}
                  data-cursor="Inspect"
                  className="group block"
                >
                  <div className="p-3 pb-0">
                    <ParallaxPhoto
                      assetKey={study.heroImage}
                      aspectClass="aspect-[16/10]"
                      roundedClass="rounded-[18px]"
                      travelPercent={4}
                      sizes="(max-width: 768px) 100vw, 48vw"
                    />
                  </div>
                  <div className="p-6 sm:p-7 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                      <span>{study.category}</span>
                      <span className="tabular-nums">{study.year}</span>
                    </div>
                    <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                      {study.clientLabel}: {study.title}
                    </h3>
                    <p className="type-body text-[var(--muted)]">
                      {study.summary}
                    </p>
                  </div>
                </Link>
                <div className="px-6 sm:px-7 pb-7 pt-2 flex items-center justify-between gap-4">
                  <span className="font-[family-name:var(--font-editorial-sans)] text-[13px] text-[var(--muted)]">
                    {study.engagementType}
                  </span>
                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)] shrink-0"
                  >
                    <span>Inspect details</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
