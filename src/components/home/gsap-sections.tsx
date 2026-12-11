"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homepageContent } from "@/data/homepage";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger counter-drift showcase comparing legacy 10 blue links against 1 synthesized AI answer.
 */
export function GsapComparisonShowcase() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        "[data-specimen-left]",
        { yPercent: -6 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        "[data-specimen-right]",
        { yPercent: 14 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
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

      <div className="editorial-frame mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-end">
        <div className="md:col-span-5 flex flex-col gap-4 overflow-clip">
          <div className="h-[22svh] sm:h-[26svh] md:h-[32svh] overflow-clip">
            <span
              data-specimen-left
              aria-hidden="true"
              className="block text-[clamp(10rem,25vw,22rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums text-[var(--muted)] select-none will-change-transform"
            >
              {homepageContent.showcase.leftSpecimen}
            </span>
          </div>
          <p className="type-small font-medium text-[var(--muted)] pb-6">
            {homepageContent.showcase.leftCaption}
          </p>
        </div>

        <div className="md:col-start-6 md:col-span-7 flex flex-col gap-4 overflow-clip bg-[var(--ink)] md:bg-transparent px-6 pt-6 md:p-0 text-[var(--bg)] md:text-[var(--ink)]">
          <div className="h-[22svh] sm:h-[26svh] md:h-[32svh] overflow-clip">
            <span
              data-specimen-right
              aria-hidden="true"
              className="block text-[clamp(10rem,25vw,22rem)] font-medium leading-[0.8] tracking-[-0.06em] tabular-nums text-[var(--bg)] md:text-[var(--ink)] select-none will-change-transform"
            >
              {homepageContent.showcase.rightSpecimen}
            </span>
          </div>
          <p className="type-small font-medium text-[var(--field-dark-ink)] md:text-[var(--accent)] pb-6">
            {homepageContent.showcase.rightCaption}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * GSAP ScrollTrigger staggered diagonal reveal for the 4-stage process staircase.
 */
export function GsapProcessStaircase() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const columnStarts = [
    "lg:col-start-1 lg:col-span-6",
    "lg:col-start-3 lg:col-span-6",
    "lg:col-start-5 lg:col-span-6",
    "lg:col-start-7 lg:col-span-6",
  ];
  const mobileIndents = ["pl-0", "pl-3 sm:pl-8", "pl-6 sm:pl-14", "pl-9 sm:pl-20"];

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const rows = gsap.utils.toArray<HTMLElement>("[data-stair-step]");
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0.25, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-32 overflow-clip"
    >
      <div className="editorial-frame">
        <ol className="flex flex-col gap-10 md:gap-14">
          {homepageContent.process.stages.map((stage, idx) => (
            <li key={stage.line} className="grid grid-cols-1 lg:grid-cols-12">
              <div
                data-stair-step
                className={`${columnStarts[idx]} ${mobileIndents[idx]} lg:pl-0 flex flex-col gap-3 will-change-transform`}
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
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
