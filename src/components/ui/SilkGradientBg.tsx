import React from "react";

/**
 * Optimized SilkGradientBg (Ponytail Zero-Bloat Edition)
 * Replaces heavy 60fps requestAnimationFrame SVG feTurbulence re-rasterization
 * with GPU-accelerated CSS ambient gradient that runs on the compositor thread.
 */
export function SilkGradientBg() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden opacity-30 dark:opacity-45"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)",
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div
        className="w-full h-full animate-float transition-opacity duration-700"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(87, 210, 244, 0.45) 0%, transparent 60%),
            radial-gradient(circle at 80% 40%, rgba(27, 106, 167, 0.4) 0%, transparent 60%),
            radial-gradient(circle at 50% 80%, rgba(3, 28, 38, 0.5) 0%, transparent 70%)
          `,
          transform: "translateZ(0)",
        }}
      />
    </div>
  );
}
