import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ExperiencePhoto } from "@/data/experienceData";
import { cn } from "@/lib/utils";

interface ExperiencePhotoGalleryProps {
  photos: ExperiencePhoto[];
  roleTitle: string;
  roleIndex: string;
}

export function ExperiencePhotoGallery({
  photos,
  roleTitle,
  roleIndex,
}: ExperiencePhotoGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setLightboxOpen(false);
  }, [roleIndex]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft" && photos.length > 1) {
        setActiveIdx((prev) => (prev - 1 + photos.length) % photos.length);
      }
      if (e.key === "ArrowRight" && photos.length > 1) {
        setActiveIdx((prev) => (prev + 1) % photos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="rounded-xl border-2 border-foreground/75 dark:border-primary/50 bg-muted/40 dark:bg-slate-900/70 p-6 text-center space-y-4">
        <div className="mx-auto w-24 h-20 flex items-center justify-center">
          <svg viewBox="0 0 110 86" className="w-full h-full" aria-hidden="true">
            <rect
              x="12"
              y="22"
              width="86"
              height="54"
              rx="10"
              className="fill-[#fff3a8] dark:fill-slate-800 stroke-[#2a2620] dark:stroke-primary"
              strokeWidth="2.4"
            />
            <path
              d="M 34 22 L 42 11 H 68 L 76 22 Z"
              className="fill-[#d6e8ff] dark:fill-slate-700 stroke-[#2a2620] dark:stroke-primary"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle
              cx="55"
              cy="49"
              r="16"
              className="fill-card stroke-[#2a2620] dark:stroke-primary"
              strokeWidth="2.4"
            />
            <circle cx="55" cy="49" r="8" className="fill-[#8cbeff] dark:fill-primary" />
            <circle cx="84" cy="33" r="3.5" fill="#d9472f" />
          </svg>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
            Photo Documentation Slot · Role #{roleIndex}
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            No field photos attached for {roleTitle} yet. Photos added to this role appear here with slide controls and full-screen zoom.
          </p>
        </div>
      </div>
    );
  }

  const current = photos[activeIdx] ?? photos[0];

  return (
    <div className="space-y-3">
      {/* Main Photo Frame */}
      <div className="relative rounded-xl border-2 border-foreground/80 dark:border-primary/60 bg-muted/40 dark:bg-slate-900/70 p-2.5 overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-foreground/20 bg-card flex items-center justify-center">
          <img
            src={current.src}
            alt={current.caption}
            decoding="async"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Zoom photo"
            className="twin-pill absolute top-3 right-3 bg-card/95 text-foreground px-2.5 py-1.5 font-mono text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
                className="twin-pill absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-card/95 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % photos.length)}
                aria-label="Next photo"
                className="twin-pill absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-card/95 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Caption Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 px-1">
          <span className="font-hand text-base text-foreground leading-none">
            {current.caption}
          </span>
          <span className="font-mono text-[11px] font-bold text-muted-foreground">
            {current.date ? `${current.date} · ` : ""}
            {activeIdx + 1} / {photos.length}
          </span>
        </div>
      </div>

      {/* Thumbnail Strip */}
      {photos.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {photos.map((photo, idx) => (
            <button
              key={`${photo.caption}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "w-16 h-11 rounded-lg overflow-hidden border-2 transition-all cursor-pointer",
                idx === activeIdx
                  ? "border-primary shadow-[2px_2px_0px_hsl(var(--primary)/0.6)]"
                  : "border-foreground/25 opacity-70 hover:opacity-100"
              )}
            >
              <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Overlay */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[100] bg-black/85 p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="twin-panel bg-card max-w-4xl w-full p-3 sm:p-4 space-y-3 relative"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoom preview"
              className="twin-pill absolute -top-3 -right-3 w-9 h-9 bg-[#ffde59] text-[#2a2620] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={current.src}
              alt={current.caption}
              className="w-full max-h-[75vh] object-contain rounded-lg bg-muted/30"
            />
            <div className="flex items-center justify-between gap-2 px-1">
              <p className="font-hand text-lg text-foreground">{current.caption}</p>
              {current.date && (
                <span className="font-mono text-xs font-bold text-muted-foreground">
                  {current.date}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
