"use client";

import * as React from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { mediaAssets, type MediaAssetKey } from "@/data/media";

gsap.registerPlugin(ScrollTrigger);

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const QUINT_OUT = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[var(--accent)] pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

interface MagneticActionProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticAction({
  children,
  className,
  strength = 0.22,
}: MagneticActionProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof window === "undefined") return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * strength;
      xTo(relX);
      yTo(relY);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={cn("inline-block will-change-transform", className)}>
      {children}
    </div>
  );
}

interface MaskedHeadlineProps {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
}

export function MaskedHeadline({
  lines,
  as = "h1",
  className,
}: MaskedHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={cn("type-display", className)}>
      {lines.map((line, index) => (
        <span key={line} className="masked-line-wrap">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { y: "106%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.9,
              delay: 0.1 + index * 0.11,
              ease: EXPO_OUT,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 22,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay,
        ease: QUINT_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  assetKey: MediaAssetKey;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  travelPercent?: number;
  sizes?: string;
  showCaption?: boolean;
  cursorLabel?: string;
}

/**
 * GSAP ScrollTrigger scrubbed parallax photograph container.
 * Uses GPU-only transform (yPercent + scale) inside overflow-clip.
 */
export function ParallaxPhoto({
  assetKey,
  className,
  aspectClass = "aspect-[4/3]",
  priority = false,
  travelPercent = 7,
  sizes = "(max-width: 768px) 100vw, 50vw",
  showCaption = false,
  cursorLabel,
}: ParallaxPhotoProps) {
  const asset = mediaAssets[assetKey];
  const containerRef = React.useRef<HTMLElement | null>(null);
  const mediaRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !mediaRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      gsap.fromTo(
        mediaRef.current,
        {
          yPercent: -travelPercent,
          scale: 1.13,
        },
        {
          yPercent: travelPercent,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.45,
          },
        }
      );
    },
    { scope: containerRef, dependencies: [travelPercent] }
  );

  return (
    <figure
      ref={containerRef}
      data-cursor={cursorLabel}
      className={cn("m-0", className)}
    >
      <div
        className={cn(
          "relative w-full overflow-clip bg-[var(--surface)]",
          aspectClass
        )}
      >
        <div
          ref={mediaRef}
          className="relative size-full will-change-transform"
        >
          <Image
            src={asset.src}
            alt={asset.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover photo-archival"
          />
        </div>
      </div>
      {showCaption ? (
        <figcaption className="mt-3 type-small text-[var(--muted)]">
          {asset.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

interface OpeningWindowSceneProps {
  assetKey: MediaAssetKey;
  heading: string;
  caption: string;
}

/**
 * GSAP ScrollTrigger scrubbed Opening Window architectural AI compute reveal.
 * Smoothly expands from an inset frame to full viewport bleed with counter-parallax zoom.
 */
export function OpeningWindowScene({
  assetKey,
  heading,
  caption,
}: OpeningWindowSceneProps) {
  const asset = mediaAssets[assetKey];
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const imgWrapRef = React.useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !frameRef.current || !imgWrapRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frameRef.current,
          start: "top 88%",
          end: "center 38%",
          scrub: 0.65,
        },
      });

      tl.fromTo(
        frameRef.current,
        { clipPath: "inset(10% 13% 10% 13%)" },
        { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
        0
      ).fromTo(
        imgWrapRef.current,
        { scale: 1.18, yPercent: -6 },
        { scale: 1.02, yPercent: 5, ease: "none" },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="opening-window-heading"
      className="w-full bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="editorial-frame grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10">
        <div className="lg:col-span-5">
          <h2 id="opening-window-heading" className="type-head text-[var(--ink)]">
            {heading}
          </h2>
        </div>
        <div className="lg:col-start-6 lg:col-span-7">
          <p className="type-lead max-w-[46ch] text-[var(--muted)]">{caption}</p>
        </div>
      </div>

      <div
        data-cursor="Explore"
        className="relative w-full h-[56svh] sm:h-[68svh] lg:h-[82svh] overflow-clip"
      >
        <div
          ref={frameRef}
          className="relative size-full overflow-clip bg-[var(--ink)] will-change-transform"
        >
          <div
            ref={imgWrapRef}
            className="relative size-full will-change-transform"
          >
            <Image
              src={asset.src}
              alt={asset.alt}
              fill
              sizes="100vw"
              className="object-cover photo-archival"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface GsapCapabilityMarqueeProps {
  items: string[];
}

/**
 * Smooth GPU-driven GSAP continuous capability ticker.
 * Pauses gently on hover and renders static readable flow under prefers-reduced-motion.
 */
export function GsapCapabilityMarquee({ items }: GsapCapabilityMarqueeProps) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const tweenRef = React.useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      if (!trackRef.current) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: trackRef }
  );

  return (
    <div
      aria-label="Core AI and GEO capabilities"
      onMouseEnter={() => tweenRef.current?.timeScale(0.25)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
      className="w-full bg-[var(--ink)] text-[var(--bg)] py-4"
    >
      <div className="editorial-frame">
        <div className="overflow-clip">
          <div
            ref={trackRef}
            className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
          >
            {[...items, ...items].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="inline-flex items-center gap-10 type-small font-medium text-[var(--field-dark-ink)]"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="inline-block size-2 bg-[var(--accent)]"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface InkFillStatementProps {
  text: string;
  className?: string;
}

export function InkFillStatement({ text, className }: InkFillStatementProps) {
  const ref = React.useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = useReducedMotion();
  const words = React.useMemo(() => text.split(/\s+/), [text]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.48"],
  });

  if (prefersReduced) {
    return (
      <p ref={ref} className={cn("text-[var(--ink)]", className)}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={cn("text-[var(--ink)]", className)}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        return (
          <React.Fragment key={`${word}-${index}`}>
            <InkWord
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
            {index < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </p>
  );
}

function InkWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.46, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

interface RollingFigureProps {
  value: string;
  className?: string;
}

export function RollingFigure({ value, className }: RollingFigureProps) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const numericMatch = value.match(/^(\.?)(\d+)$/);
  const prefix = numericMatch ? numericMatch[1] : "";
  const target = numericMatch ? Number(numericMatch[2]) : null;

  const [display, setDisplay] = React.useState(value);

  React.useEffect(() => {
    if (!isInView || prefersReduced || target === null || target === 0) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, target, {
      duration: 0.95,
      ease: EXPO_OUT,
      onUpdate: (latest) => {
        setDisplay(`${prefix}${Math.round(latest)}`);
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReduced, prefix, target, value]);

  return (
    <motion.span
      ref={ref}
      initial={prefersReduced ? false : { opacity: 0.4, y: 14 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, ease: EXPO_OUT }}
      className={cn("inline-block tabular-nums leading-none", className)}
    >
      {display}
    </motion.span>
  );
}
