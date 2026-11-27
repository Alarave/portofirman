import React, { useEffect, useRef } from "react";

/**
 * Optimized CursorSpotlight (Zero-Rerender Edition)
 * Directly updates DOM element style using requestAnimationFrame throttling
 * without triggering React reconciliation or state re-renders on mousemove.
 */
export const CursorSpotlight: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion || isTouchDevice || !spotlightRef.current) return;

    const el = spotlightRef.current;
    let rafId: number | null = null;
    let targetX = -1000;
    let targetY = -1000;

    const updatePosition = () => {
      el.style.transform = `translate3d(${targetX - 300}px, ${targetY - 300}px, 0)`;
      rafId = null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (el.style.opacity !== "1") {
        el.style.opacity = "1";
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handlePointerLeave = () => {
      el.style.opacity = "0";
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.body.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.body.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[600px] h-[600px] z-30 opacity-0 transition-opacity duration-300 will-change-transform"
      style={{
        background: "radial-gradient(circle, hsl(var(--primary) / 0.07), transparent 75%)",
      }}
    />
  );
};
