"use client";

import * as React from "react";
import gsap from "gsap";

/**
 * Context-aware Editorial Cursor powered by GSAP quickTo (zero React re-renders per frame).
 * Active strictly on fine-pointer desktop viewports; automatically bypassed on touch devices,
 * text input controls, and prefers-reduced-motion.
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

    // Position centered on cursor coordinate
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.11, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.11, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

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
          width: 82,
          height: 82,
          backgroundColor: "var(--accent)",
          borderColor: "var(--accent)",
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
          scale: 1.4,
          backgroundColor: "var(--accent)",
          duration: 0.2,
          ease: "power2.out",
        });
        gsap.to(ring, {
          opacity: 0.9,
          width: 48,
          height: 48,
          backgroundColor: "rgba(140, 20, 28, 0.08)",
          borderColor: "var(--accent)",
          scale: 1,
          duration: 0.26,
          ease: "power3.out",
        });
        return;
      }

      // Default neutral editorial state
      labelEl.textContent = "";
      gsap.to(labelEl, { opacity: 0, scale: 0.8, duration: 0.12 });
      gsap.to(dot, {
        opacity: 1,
        scale: 1,
        backgroundColor: "var(--accent)",
        duration: 0.2,
        ease: "power2.out",
      });
      gsap.to(ring, {
        opacity: 0.65,
        width: 34,
        height: 34,
        backgroundColor: "transparent",
        borderColor: "var(--ink)",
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
      gsap.to(ring, { scale: 0.84, duration: 0.12, ease: "power2.out" });
      gsap.to(dot, { scale: 0.75, duration: 0.12, ease: "power2.out" });
    };

    const onPointerUp = () => {
      if (!isVisible || activeMode === "text") return;
      gsap.to(ring, { scale: 1, duration: 0.22, ease: "power3.out" });
      gsap.to(dot, {
        scale: activeMode === "interactive" ? 1.4 : 1,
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
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border-2 border-[var(--ink)] will-change-transform"
        style={{ width: 34, height: 34 }}
      >
        <span
          ref={labelRef}
          className="text-[13px] font-medium tracking-[-0.01em] text-[var(--accent-ink)] opacity-0 select-none"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[91] hidden lg:block size-2 rounded-full bg-[var(--accent)] will-change-transform"
      />
    </>
  );
}
