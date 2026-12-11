"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { caseStudies, type CaseStudy } from "@/data/work";
import { mediaAssets } from "@/data/media";
import { cn } from "@/lib/utils";
import { RevealBlock } from "@/components/motion/primitives";

const filters = ["All", "GEO & Search", "ChatGPT Ads", "Enterprise RAG"] as const;
type FilterOption = (typeof filters)[number];

export function WorkStripsSection() {
  const [activeFilter, setActiveFilter] = React.useState<FilterOption>("All");
  const [hoveredSlug, setHoveredSlug] = React.useState<string | null>(null);

  const visibleStudies: CaseStudy[] =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((item) => item.category === activeFilter);

  return (
    <section
      aria-labelledby="work-section-heading"
      className="w-full bg-[var(--bg)] py-20 md:py-32"
    >
      <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        {/* Sticky Left Rail */}
        <div className="lg:col-span-3 lg:sticky lg:top-24 flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between lg:flex-col lg:items-start gap-4">
            <h2 id="work-section-heading" className="type-head text-[var(--ink)]">
              Selected work
            </h2>
            <nav
              aria-label="Filter case blueprints by discipline"
              className="flex flex-wrap lg:flex-col gap-x-4 gap-y-2"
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
                      "relative text-left type-small transition-colors cursor-pointer py-1 w-fit",
                      isActive
                        ? "text-[var(--ink)] font-medium"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    )}
                  >
                    <span>{filter}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="work-filter-bar"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)]"
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          <p className="type-small text-[var(--muted)] max-w-[24ch] hidden lg:block">
            Modeled US engagement blueprints documenting our exact technical architecture and measurement standards.
          </p>

          <Link
            href="/work"
            className="editorial-link type-small font-medium text-[var(--ink)] w-fit"
          >
            All case blueprints
          </Link>
        </div>

        {/* Right 4-Frame Strips */}
        <div
          className="lg:col-span-9 flex flex-col gap-12"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {visibleStudies.map((study, index) => {
            const dimmed = hoveredSlug !== null && hoveredSlug !== study.slug;
            return (
              <RevealBlock key={study.slug} delay={index * 0.06}>
                <Link
                  href={`/work/${study.slug}`}
                  data-cursor="Inspect"
                  onMouseEnter={() => setHoveredSlug(study.slug)}
                  onFocus={() => setHoveredSlug(study.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className={cn(
                    "group block transition-opacity duration-200",
                    dimmed ? "opacity-60" : "opacity-100"
                  )}
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {study.stripImages.map((imgKey, imgIdx) => {
                      const asset = mediaAssets[imgKey];
                      return (
                        <div
                          key={`${study.slug}-${imgKey}-${imgIdx}`}
                          className="relative aspect-[4/3] overflow-clip bg-[var(--surface)]"
                        >
                          <Image
                            src={asset.src}
                            alt={asset.alt}
                            fill
                            sizes="(max-width: 768px) 48vw, 22vw"
                            className="object-cover photo-archival transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4 type-small">
                    <span className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {study.clientLabel}: {study.title}
                    </span>
                    <span className="hidden sm:inline text-[var(--muted)]">
                      {study.descriptor}
                    </span>
                    <span className="tabular-nums text-[var(--muted)] shrink-0">
                      {study.year}
                    </span>
                  </div>
                </Link>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
