"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useReducedMotion } from "framer-motion";
import { homepageContent } from "@/data/homepage";
import { mediaAssets } from "@/data/media";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MagneticAction, MaskedHeadline } from "@/components/motion/primitives";

gsap.registerPlugin(ScrollTrigger);

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroMasthead() {
  const heroRef = React.useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (!heroRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      // Crisp opening mosaic shutter stagger
      gsap.fromTo(
        "[data-hero-photo]",
        { scale: 1.12 },
        {
          scale: 1.03,
          duration: 1.15,
          stagger: 0.08,
          ease: "power3.out",
        }
      );

      // Multi-speed GSAP ScrollTrigger depth parallax across mosaic frames
      const photos = gsap.utils.toArray<HTMLElement>("[data-hero-photo]");
      photos.forEach((photo, idx) => {
        const speed = idx % 2 === 0 ? 11 : -7;
        gsap.to(photo, {
          yPercent: speed,
          scale: 1.11,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });

      // Subtle upward lift on headline column while scrolling past hero
      gsap.to("[data-hero-title]", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="ChatGPT Agency USA introduction"
      className="relative w-full bg-[var(--bg)] pb-16 md:pb-24"
    >
      {/* Top 48–52% Gutterless 6-col x 2-row AI Editorial Mosaic Masthead */}
      <div className="relative w-full h-[38svh] sm:h-[44svh] lg:h-[50svh] overflow-clip bg-[var(--ink)]">
        <div className="grid h-full w-full grid-cols-3 lg:grid-cols-6 grid-rows-2 gap-0">
          {homepageContent.hero.mastheadCells.map((cell, idx) => {
            const colClass =
              cell.colSpan === 2
                ? "col-span-2 lg:col-span-2"
                : "col-span-1 lg:col-span-1";
            const rowClass = cell.rowSpan === 2 ? "row-span-2" : "row-span-1";
            const mobileVisibility = idx >= 5 ? "hidden lg:block" : "block";

            if (cell.type === "color") {
              const toneBg =
                cell.tone === "accent"
                  ? "bg-[var(--accent)]"
                  : cell.tone === "surface"
                    ? "bg-[var(--surface)]"
                    : "bg-[var(--ink)]";
              return (
                <div
                  key={cell.id}
                  aria-hidden="true"
                  className={cn(
                    "relative size-full",
                    colClass,
                    rowClass,
                    mobileVisibility,
                    toneBg
                  )}
                />
              );
            }

            const asset = cell.imageKey
              ? mediaAssets[cell.imageKey]
              : mediaAssets.heroFacade;

            return (
              <div
                key={cell.id}
                className={cn(
                  "relative size-full overflow-clip bg-[var(--surface)]",
                  colClass,
                  rowClass,
                  mobileVisibility
                )}
              >
                <div
                  data-hero-photo
                  className="relative size-full will-change-transform"
                >
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    priority={idx < 4}
                    sizes={
                      cell.colSpan === 2
                        ? "(max-width: 1024px) 66vw, 34vw"
                        : "(max-width: 1024px) 34vw, 17vw"
                    }
                    className="object-cover photo-archival"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Below Masthead: Title starting precisely on the 42% Editorial Axis, Standfirst & Action Left */}
      <div className="editorial-frame pt-12 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          <motion.div
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-start gap-6 lg:pr-8"
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: EXPO_OUT }}
          >
            <p className="type-lead max-w-[32ch] text-[var(--ink)]">
              {homepageContent.hero.standfirst}
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <MagneticAction>
                <Button asChild size="lg" data-cursor="Audit">
                  <Link href={siteConfig.primaryAction.href}>
                    {homepageContent.hero.primaryCta}
                  </Link>
                </Button>
              </MagneticAction>
              <Link
                href={siteConfig.secondaryAction.href}
                className="editorial-link type-body font-medium text-[var(--ink)]"
              >
                {homepageContent.hero.secondaryCta}
              </Link>
            </div>
          </motion.div>

          <div
            data-hero-title
            className="order-1 lg:order-2 lg:col-start-6 lg:col-span-7 will-change-transform"
          >
            <MaskedHeadline
              as="h1"
              lines={[
                homepageContent.hero.headlineLine1,
                homepageContent.hero.headlineLine2,
              ]}
              className="text-[var(--ink)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
