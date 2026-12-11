"use client";

import * as React from "react";
import gsap from "gsap";

/**
 * Quiet Scientific-Journal Editorial Cursor powered by GSAP quickTo.
 * Keeps Slate Dark (#141413) neutral tone everywhere and avoids decorative Clay washes;
 * gently morphs into a Slate Dark pill with Ivory text on labeled editorial cards.
 */
export function EditorialCursor() {
  const dotRef = React.useRef<HTMLDivElement | null>(null);
  const ringRef = React.useRef<HTMLDivElement | null>(null);
  const labelRef = React.useRef<HTMLSpanElement | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.38, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.38, ease: "power3.out" });

    let isVisible = false;
    let activeMode: "default" | "interactive" | "labeled" | "text" = "default";
    let currentLabel = "";

    const setCursorVisual = (
      mode: "default" | "interactive" | "labeled" | "text",
      label = ""
    ) => {
      if (mode === activeMode && label === currentLabel) return;
      activeMode = mode;
      currentLabel = label;

      if (mode === "text") {
        gsap.to([dot, ring], { opacity: 0, duration: 0.16, ease: "power2.out" });
        return;
      }

      if (mode === "labeled") {
        labelEl.textContent = label;
        gsap.to(dot, { opacity: 0, scale: 0.4, duration: 0.18, ease: "power2.out" });
        gsap.to(ring, {
          opacity: 1,
          width: 78,
          height: 78,
          backgroundColor: "#141413",
          borderColor: "#141413",
          scale: 1,
          duration: 0.28,
          ease: "power3.out",
        });
        gsap.to(labelEl, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
        return;
      }

      if (mode === "interactive") {
        labelEl.textContent = "";
        gsap.to(labelEl, { opacity: 0, scale: 0.8, duration: 0.12 });
        gsap.to(dot, {
          opacity: 1,
          scale: 1.35,
          backgroundColor: "#141413",
          duration: 0.2,
          ease: "power2.out",
        });
        gsap.to(ring, {
          opacity: 0.8,
          width: 44,
          height: 44,
          backgroundColor: "rgba(20, 20, 19, 0.05)",
          borderColor: "#141413",
          scale: 1,
          duration: 0.26,
          ease: "power3.out",
        });
        return;
      }

      labelEl.textContent = "";
      gsap.to(labelEl, { opacity: 0, scale: 0.8, duration: 0.12 });
      gsap.to(dot, {
        opacity: 0.9,
        scale: 1,
        backgroundColor: "#141413",
        duration: 0.2,
        ease: "power2.out",
      });
      gsap.to(ring, {
        opacity: 0.45,
        width: 32,
        height: 32,
        backgroundColor: "transparent",
        borderColor: "#87867f",
        scale: 1,
        duration: 0.28,
        ease: "power3.out",
      });
    };

    const inspectTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setCursorVisual("default");
        return;
      }
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setCursorVisual("text");
        return;
      }
      const labeledEl = target.closest<HTMLElement>("[data-cursor]");
      if (labeledEl?.dataset.cursor) {
        setCursorVisual("labeled", labeledEl.dataset.cursor);
        return;
      }
      if (target.closest("a, button, [role='button'], [role='tab'], [role='slider']")) {
        setCursorVisual("interactive");
        return;
      }
      setCursorVisual("default");
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!isVisible) {
        isVisible = true;
        gsap.set([dot, ring], { x: event.clientX, y: event.clientY });
        setCursorVisual("default");
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
      inspectTarget(event.target);
    };

    const onPointerDown = () => {
      if (!isVisible || activeMode === "text") return;
      gsap.to(ring, { scale: 0.86, duration: 0.12, ease: "power2.out" });
      gsap.to(dot, { scale: 0.75, duration: 0.12, ease: "power2.out" });
    };

    const onPointerUp = () => {
      if (!isVisible || activeMode === "text") return;
      gsap.to(ring, { scale: 1, duration: 0.22, ease: "power3.out" });
      gsap.to(dot, {
        scale: activeMode === "interactive" ? 1.35 : 1,
        duration: 0.22,
        ease: "power3.out",
      });
    };

    const onDocumentLeave = () => {
      isVisible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.18, ease: "power2.out" });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onDocumentLeave, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener(
        "pointerleave",
        onDocumentLeave
      );
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border border-[var(--color-cloud-dark)] opacity-0 will-change-transform"
        style={{ width: 32, height: 32 }}
      >
        <span
          ref={labelRef}
          className="font-[family-name:var(--font-editorial-sans)] text-[13px] font-medium tracking-[-0.01em] text-[var(--color-ivory-light)] opacity-0 select-none"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden lg:block size-1.5 rounded-full bg-[var(--color-slate-dark)] opacity-0 will-change-transform"
      />
    </>
  );
}
