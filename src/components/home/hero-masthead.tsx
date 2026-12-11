"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { homepageContent } from "@/data/homepage";
import { mediaAssets } from "@/data/media";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { MagneticAction } from "@/components/motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Anthropic Scientific Field-Journal Hero Composition:
 * 1) Asymmetric Two-Column Hero Heading Block (61px Sans weight 700 with persistent inline underlined links left,
 *    20px Serif standfirst + single Clay Filled CTA right)
 * 2) Featured Manilla Hero Card (#f5e3c7, 24px radius, zero shadow) combining 68px Serif display reflection
 *    and our vintage 19th-century botanical-neural field-journal illustration with gentle GSAP parallax.
 */
export function HeroMasthead() {
  const heroRef = React.useRef<HTMLElement | null>(null);
  const plateRef = React.useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (!heroRef.current || !plateRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        plateRef.current,
        { yPercent: -4, scale: 1.04 },
        {
          yPercent: 5,
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: heroRef }
  );

  const featuredPlate = mediaAssets.heroFacade;

  return (
    <section
      ref={heroRef}
      aria-label="ChatGPT Agency USA introduction"
      className="w-full bg-[var(--color-ivory-medium)] pt-16 sm:pt-24 lg:pt-28 pb-16 md:pb-24"
    >
      <div className="editorial-frame flex flex-col gap-14 md:gap-20">
        {/* Asymmetric Hero Heading Block (max-w-1280px, generous calm whitespace) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: 61px Sans weight 700 declarative statement with persistent 1px underlined inline links */}
          <motion.div
            className="lg:col-span-7"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
          >
            <h1 className="type-heading-sans text-[var(--color-slate-dark)]">
              Win{" "}
              <Link
                href="/services/chatgpt-seo-geo"
                className="inline-print-link"
              >
                ChatGPT citations
              </Link>{" "}
              &amp;{" "}
              <Link
                href="/services/custom-gpt-development"
                className="inline-print-link"
              >
                private AI
              </Link>
              .
            </h1>
          </motion.div>

          {/* Right: 20px Serif supporting paragraph + Single Clay Primary CTA */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-start gap-7 lg:pt-2"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: EXPO_OUT }}
          >
            <p className="type-body text-[var(--color-slate-dark)]">
              {homepageContent.hero.standfirst}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <MagneticAction>
                <Button asChild variant="default" size="lg" data-cursor="Audit">
                  <Link href={siteConfig.primaryAction.href}>
                    {homepageContent.hero.primaryCta}
                  </Link>
                </Button>
              </MagneticAction>
              <Link
                href={siteConfig.secondaryAction.href}
                className="inline-print-link inline-flex items-center gap-1.5 font-[family-name:var(--font-editorial-sans)] text-[15px] font-medium text-[var(--color-slate-dark)]"
              >
                <span>{homepageContent.hero.secondaryCta}</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Featured Manilla Hero Card (#f5e3c7, 24px radius, zero shadow, zero border) */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.22, ease: EXPO_OUT }}
          className="paper-card-manilla p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h2 className="type-display-serif text-[var(--color-slate-dark)]">
              One answer replaces ten links.
            </h2>
            <p className="type-body text-[var(--color-slate-dark)] max-w-[44ch]">
              Our 2026 Austin &amp; New York field study documents how OAI-SearchBot crawl hygiene, JSON-LD entity precision, and third-party consensus decide which three vendors ChatGPT names.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Button asChild variant="ivory" size="default" data-cursor="Read">
                <Link href="/blog/how-chatgpt-search-chooses-which-brands-to-cite">
                  Read field study
                </Link>
              </Button>
              <Link
                href="/work"
                className="inline-print-link font-[family-name:var(--font-editorial-sans)] text-[14px] font-medium text-[var(--color-slate-dark)]"
              >
                View engagement blueprints
              </Link>
            </div>
          </div>

          <div
            data-cursor="Inspect"
            className="lg:col-span-6 relative aspect-[16/10] w-full overflow-clip rounded-[18px]"
          >
            <div
              ref={plateRef}
              className="relative size-full will-change-transform"
            >
              <Image
                src={featuredPlate.src}
                alt={featuredPlate.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
