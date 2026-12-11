"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homepageContent } from "@/data/homepage";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger counter-drift comparison on calm Ivory Light (#faf9f5) 24px cards.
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
        { yPercent: -5 },
        {
          yPercent: 7,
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
        { yPercent: 7 },
        {
          yPercent: -5,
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
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-10 border-t border-[var(--color-stone)]">
          <div className="lg:col-span-5">
            <h2
              id="comparison-heading"
              className="type-display-serif text-[var(--color-slate-dark)]"
            >
              {homepageContent.showcase.heading}
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="type-body max-w-[56ch] text-[var(--color-slate-dark)]">
              {homepageContent.showcase.paragraph}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="paper-card p-8 sm:p-10 flex flex-col justify-between gap-6 overflow-clip">
            <span className="font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--muted)]">
              {homepageContent.showcase.leftCaption}
            </span>
            <span
              data-specimen-left
              aria-hidden="true"
              className="block font-[family-name:var(--font-editorial-serif)] text-[clamp(6.5rem,14vw,11rem)] leading-[0.88] tracking-[-0.03em] tabular-nums text-[var(--color-cloud-dark)] select-none will-change-transform"
            >
              {homepageContent.showcase.leftSpecimen}
            </span>
            <p className="type-body text-[var(--muted)]">
              Ten organic links and four stacked text ads competing for ~6.4% impulse clicks before buyers finish vetting options.
            </p>
          </div>

          <div className="paper-card-manilla p-8 sm:p-10 flex flex-col justify-between gap-6 overflow-clip">
            <span className="font-[family-name:var(--font-editorial-sans)] text-[14px] font-semibold text-[var(--color-slate-dark)]">
              {homepageContent.showcase.rightCaption}
            </span>
            <span
              data-specimen-right
              aria-hidden="true"
              className="block font-[family-name:var(--font-editorial-serif)] text-[clamp(6.5rem,14vw,11rem)] leading-[0.88] tracking-[-0.03em] tabular-nums text-[var(--color-slate-dark)] select-none will-change-transform"
            >
              {homepageContent.showcase.rightSpecimen}
            </span>
            <p className="type-body text-[var(--color-slate-dark)]">
              One clean Sponsored Unit below a synthesized answer—~0.91% native CTR, yet clickers arrive ready to compare or check out.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * GSAP ScrollTrigger staggered 4-stage methodology grid on Oat Warm (#e3dacc) 24px surface.
 */
export function GsapProcessStaircase() {
  const sectionRef = React.useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const cards = gsap.utils.toArray<HTMLElement>("[data-stair-step]");
      gsap.fromTo(
        cards,
        { opacity: 0.3, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="w-full py-16 md:py-24"
    >
      <div className="editorial-frame">
        <div className="paper-card-oat p-8 sm:p-10 lg:p-14 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2
                id="process-heading"
                className="type-display-serif text-[var(--color-slate-dark)]"
              >
                {homepageContent.process.heading}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="type-body text-[var(--color-slate-dark)] max-w-[46ch]">
                Every US campaign follows four auditable milestones from Context Hint audit and CAPI wiring to verified holdout ROAS.
              </p>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {homepageContent.process.stages.map((stage) => (
              <li
                key={stage.line}
                data-stair-step
                className="paper-card p-6 sm:p-7 flex flex-col justify-between gap-4 will-change-transform"
              >
                <h3 className="type-subheading-sans text-[var(--color-slate-dark)]">
                  {stage.line}
                </h3>
                <p className="type-body text-[var(--muted)]">{stage.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
