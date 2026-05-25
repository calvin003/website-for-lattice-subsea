"use client";

import { useEffect, useRef } from "react";

/**
 * InteractiveGrid — cursor-tracking spotlight grid (wodniack.dev style).
 *
 * Composition (from back to front):
 *   1. Always-on dim grid lines (very subtle, always visible)
 *   2. Soft radial glow under the cursor
 *   3. Bright grid lines, masked by a radial gradient that follows the cursor
 *      — this is what makes the cells appear to "light up" near the pointer
 *   4. Top spotlight wash + bottom fade (keeps the rest of the page composed)
 *
 * Implementation notes:
 *   - The cursor position is written to two CSS variables (--mx, --my).
 *     We use requestAnimationFrame + a lerp for buttery, GPU-friendly follow,
 *     not React state, so there are zero re-renders while the mouse moves.
 *   - We bail out on touch / coarse-pointer devices — the spotlight would just
 *     sit wherever the user last tapped, which looks broken.
 *   - prefers-reduced-motion is respected: we skip the lerp and snap directly.
 */
export function InteractiveGrid() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    // Skip the spotlight on touch / coarse-pointer devices.
    const hoverMQ = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!hoverMQ.matches) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;
    let targetX = -9999;
    let targetY = -9999;
    let currentX = -9999;
    let currentY = -9999;
    let hasMoved = false;

    const LERP = reduceMotion ? 1 : 0.18;

    const tick = () => {
      currentX += (targetX - currentX) * LERP;
      currentY += (targetY - currentY) * LERP;
      el.style.setProperty("--mx", `${currentX}px`);
      el.style.setProperty("--my", `${currentY}px`);
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        // First move: snap current to target so the spotlight doesn't
        // streak across the screen from (-9999, -9999).
        currentX = targetX;
        currentY = targetY;
      }
    };

    const onLeave = () => {
      // Park the spotlight off-screen when the cursor leaves the window.
      targetX = -9999;
      targetY = -9999;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("mouseleave", onLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={
        {
          "--mx": "-9999px",
          "--my": "-9999px",
        } as React.CSSProperties
      }
    >
      {/* Pure black base */}
      <div className="absolute inset-0 bg-black" />

      {/* 1. Always-on dim grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* 2. Soft glow under the cursor */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(320px circle at var(--mx) var(--my), rgba(255,255,255,0.07), transparent 65%)`,
        }}
      />

      {/* 3. Bright grid, revealed only near the cursor */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.26) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.26) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          WebkitMaskImage: `radial-gradient(240px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.55) 45%, transparent 80%)`,
          maskImage: `radial-gradient(240px circle at var(--mx) var(--my), black 0%, rgba(0,0,0,0.55) 45%, transparent 80%)`,
        }}
      />

      {/* 4. Top spotlight wash — keeps the headline area bright */}
      <div className="absolute inset-x-0 top-0 h-[80vh] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.05)_0%,transparent_70%)]" />

      {/* 5. Bottom fade — anchors the page */}
      <div className="absolute inset-x-0 bottom-0 h-[35vh] bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
