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
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[var(--color-slate-dark)] pointer-events-none"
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
  strength = 0.18,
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
    <Tag className={cn("type-heading-sans", className)}>
      {lines.map((line, index) => (
        <span key={line} className="masked-line-wrap">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { y: "105%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.85,
              delay: 0.08 + index * 0.1,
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
  y = 18,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.7,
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
  plateBlend?: boolean;
  roundedClass?: string;
}

/**
 * GSAP ScrollTrigger scrubbed parallax frame for scientific plates and editorial artwork.
 */
export function ParallaxPhoto({
  assetKey,
  className,
  aspectClass = "aspect-[4/3]",
  priority = false,
  travelPercent = 6,
  sizes = "(max-width: 768px) 100vw, 50vw",
  showCaption = false,
  cursorLabel,
  plateBlend = false,
  roundedClass = "",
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
          scale: 1.1,
        },
        {
          yPercent: travelPercent,
          scale: 1.03,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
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
          "relative w-full overflow-clip",
          roundedClass,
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
            className={cn("object-cover", plateBlend && "plate-parchment")}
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
 * GSAP ScrollTrigger scrubbed Scientific Monograph Showcase on Oat Warm (#e3dacc) 24px card.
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
        { clipPath: "inset(6% 8% 6% 8% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 20px)", ease: "none" },
        0
      ).fromTo(
        imgWrapRef.current,
        { scale: 1.14, yPercent: -5 },
        { scale: 1.02, yPercent: 4, ease: "none" },
        0
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="opening-window-heading"
      className="w-full py-12 md:py-16"
    >
      <div className="editorial-frame">
        <div className="paper-card-oat p-6 sm:p-10 lg:p-14 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6">
              <h2
                id="opening-window-heading"
                className="type-display-serif text-[var(--color-slate-dark)]"
              >
                {heading}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="type-body max-w-[46ch] text-[var(--color-slate-dark)]">
                {caption}
              </p>
            </div>
          </div>

          <div
            data-cursor="Explore"
            className="relative w-full aspect-[16/9] md:aspect-[21/9] overflow-clip"
          >
            <div
              ref={frameRef}
              className="relative size-full overflow-clip rounded-[20px] bg-[var(--color-oat-warm)] will-change-transform"
            >
              <div
                ref={imgWrapRef}
                className="relative size-full will-change-transform"
              >
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>
            </div>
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
 * Quiet Ivory-Light capability ribbon bordered in Stone (#cccbc8).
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
        duration: 32,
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
      className="w-full bg-[var(--color-ivory-light)] border-y border-[var(--color-stone)] py-4"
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
                className="inline-flex items-center gap-10 font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium tracking-[-0.01em] text-[var(--color-slate-dark)]"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 rounded-full bg-[var(--color-cloud-dark)]"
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
    offset: ["start 0.88", "end 0.5"],
  });

  if (prefersReduced) {
    return (
      <p ref={ref} className={cn("text-[var(--color-slate-dark)]", className)}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={cn("text-[var(--color-slate-dark)]", className)}>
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
  const opacity = useTransform(progress, range, [0.52, 1]);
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
      duration: 0.9,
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
      initial={prefersReduced ? false : { opacity: 0.45, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, ease: EXPO_OUT }}
      className={cn("inline-block tabular-nums leading-none", className)}
    >
      {display}
    </motion.span>
  );
}
