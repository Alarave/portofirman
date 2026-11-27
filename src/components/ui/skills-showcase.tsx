"use client"

import { cn } from "@/lib/utils"

export interface LanguageItem {
  name: string
  level: number
  proficiency: string
  flag: string
  code?: "ID" | "US"
  cefr?: string
  contextNote?: string
}

const CountryFlagSvg = ({ code, fallback }: { code?: "ID" | "US"; fallback: string }) => {
  if (code === "ID") {
    return (
      <svg viewBox="0 0 36 26" className="w-10 h-7 rounded-[4px] block" aria-hidden="true">
        <rect width="36" height="13" fill="#E11D48" />
        <rect y="13" width="36" height="13" fill="#FFFFFF" />
        <line x1="0" y1="13" x2="36" y2="13" stroke="#2a2620" strokeOpacity="0.15" strokeWidth="0.75" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="24.5"
          rx="3"
          fill="none"
          stroke="#2a2620"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  if (code === "US") {
    return (
      <svg viewBox="0 0 36 26" className="w-10 h-7 rounded-[4px] block" aria-hidden="true">
        <rect width="36" height="26" fill="#FFFFFF" />
        {[0, 4, 8, 12, 16, 20, 24].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="#DC2626" />
        ))}
        <rect width="16" height="14" fill="#1D4ED8" />
        {[
          [3.5, 3],
          [8, 3],
          [12.5, 3],
          [5.7, 6],
          [10.2, 6],
          [3.5, 9],
          [8, 9],
          [12.5, 9],
          [5.7, 11.8],
          [10.2, 11.8],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="0.85" fill="#FFFFFF" />
        ))}
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="24.5"
          rx="3"
          fill="none"
          stroke="#2a2620"
          strokeOpacity="0.75"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  return <span className="text-2xl leading-none">{fallback}</span>
}

const defaultLanguages: LanguageItem[] = [
  {
    name: "Indonesian",
    level: 100,
    proficiency: "Native / Fluent",
    flag: "ID",
    code: "ID",
    cefr: "NATIVE",
    contextNote: "Daily work, academic papers & specs",
  },
  {
    name: "English",
    level: 75,
    proficiency: "Professional Working",
    flag: "US",
    code: "US",
    cefr: "B2+",
    contextNote: "Technical docs, codebases & research",
  },
]

export function SkillsShowcase({ items = defaultLanguages }: { items?: LanguageItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
      {items.map((skill, index) => {
        const inferredCode: "ID" | "US" | undefined =
          skill.code ??
          (skill.name.toLowerCase().includes("indonesian")
            ? "ID"
            : skill.name.toLowerCase().includes("english")
              ? "US"
              : undefined)

        const tiltClass = index % 2 === 0 ? "md:-rotate-[0.6deg]" : "md:rotate-[0.6deg]"
        const stampBg =
          skill.level >= 95
            ? "bg-[#d7f5d9] text-[#14532d] dark:bg-emerald-950/70 dark:text-emerald-200"
            : "bg-[#d6e8ff] text-[#1e3a8a] dark:bg-sky-950/70 dark:text-sky-200"

        return (
          <div
            key={skill.name}
            className={cn(
              "twin-panel group relative bg-card/95 p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden",
              tiltClass,
            )}
          >
            {/* Subtle corner paper compass ornament */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-24 h-24 opacity-20 dark:opacity-15"
              aria-hidden="true"
            >
              <svg viewBox="0 0 96 96" className="w-full h-full text-primary">
                <circle cx="88" cy="8" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="88" cy="8" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Top Row: Flag Sticker + Name + Stamp */}
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="twin-pill bg-muted/60 dark:bg-slate-800 p-1 -rotate-3 shrink-0">
                  <CountryFlagSvg code={inferredCode} fallback={skill.flag} />
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-black tracking-tight text-foreground dark:text-slate-100 group-hover:text-primary transition-colors">
                    {skill.name}
                  </h4>
                  <p className="text-[11px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
                    {skill.proficiency}
                  </p>
                </div>
              </div>

              <span
                className={cn(
                  "px-2.5 py-0.5 rounded-md border-[1.5px] border-foreground/75 text-[10px] font-mono font-bold tracking-wider uppercase shadow-[2px_2px_0px_hsl(var(--foreground)/0.75)] rotate-2 shrink-0",
                  stampBg,
                )}
              >
                {skill.cefr ?? (skill.level >= 95 ? "NATIVE" : "WORKING")}
              </span>
            </div>

            {/* Middle: Tactile Blueprint Ruler Progress Meter */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground uppercase tracking-wider text-[10px] font-bold">
                  Fluency Meter
                </span>
                <span className="font-black text-[#2a2620] dark:text-amber-300 tabular-nums bg-[#fff3a8] dark:bg-slate-800 px-2 py-0.5 rounded border border-foreground/50 dark:border-primary/60">
                  {skill.level}%
                </span>
              </div>

              <div className="relative h-4 w-full rounded-lg border-2 border-foreground/80 dark:border-primary/60 bg-muted/60 overflow-hidden shadow-[2px_2px_0px_hsl(var(--foreground)/0.75)] dark:shadow-[2px_2px_0px_hsl(var(--primary)/0.35)]">
                {/* Filled progress bar */}
                <div
                  style={{ width: `${skill.level}%` }}
                  className={cn(
                    "absolute inset-y-0 left-0 border-r-2 border-foreground/80 dark:border-primary-foreground/50 transition-all duration-700",
                    skill.level >= 95
                      ? "bg-[#8ce296] dark:bg-emerald-500/80"
                      : "bg-[#8cbeff] dark:bg-primary",
                  )}
                />

                {/* 25% / 50% / 75% ruler tick marks */}
                <div className="relative z-10 grid grid-cols-4 h-full pointer-events-none">
                  <div className="border-r border-foreground/20 dark:border-white/20" />
                  <div className="border-r border-foreground/20 dark:border-white/20" />
                  <div className="border-r border-foreground/20 dark:border-white/20" />
                  <div />
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-2 border-t border-foreground/15 flex items-center justify-between gap-2">
              <span className="font-hand text-base text-muted-foreground leading-none">
                {skill.contextNote ??
                  (inferredCode === "ID"
                    ? "daily work, thesis & formal specs"
                    : "documentation, papers & code reviews")}
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {inferredCode ?? "LANG"}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
