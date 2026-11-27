import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Briefcase, Calendar, MapPin, Users, GraduationCap, ArrowUpRight } from "lucide-react";
import { experienceData, type ExperienceTrackColor } from "@/data/experienceData";
import { ExperiencePhotoGallery } from "@/components/ui/ExperiencePhotoGallery";
import { cn } from "@/lib/utils";

const ICONS = {
  dgx: GraduationCap,
  data: Briefcase,
  leadership: Users,
} as const;

const TONE_ACCENT_BAR: Record<ExperienceTrackColor, string> = {
  yellow: "bg-[#ffde59] dark:bg-amber-400/90",
  green: "bg-[#8ce296] dark:bg-emerald-400/90",
  blue: "bg-[#8cbeff] dark:bg-sky-400/90",
};

const TONE_BADGE_BG: Record<ExperienceTrackColor, string> = {
  yellow: "bg-[#ffde59] text-[#2a2620]",
  green: "bg-[#8ce296] text-[#14532d]",
  blue: "bg-[#8cbeff] text-[#1e3a8a]",
};

const TONE_NODE_BG: Record<ExperienceTrackColor, string> = {
  yellow: "bg-[#ffde59]",
  green: "bg-[#8ce296]",
  blue: "bg-[#8cbeff]",
};

type WorkspaceTab = "summary" | "photos";

export const ExperienceSection = () => {
  const [selectedId, setSelectedId] = useState<string>(experienceData[0].id);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("summary");

  const activeExp = experienceData.find((item) => item.id === selectedId) ?? experienceData[0];
  const ActiveIcon = ICONS[activeExp.iconKey];

  return (
    <>
      {/* Header */}
      <section className="pt-20 md:pt-28 pb-10">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight text-foreground">
              Career{" "}
              <span className="relative inline-block pb-2">
                History
                <svg
                  viewBox="0 0 180 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 w-full h-2.5 text-primary pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11 C 48 4, 112 15, 177 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
              Where I have worked and what I handled day to day.
            </p>
          </div>
        </div>
      </section>

      {/* Iconic Vertical Timeline + Clean Role Dossier */}
      <section className="pt-4 pb-24 md:pb-32 relative overflow-x-clip">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">

            {/* Left Column: Timeline Spine + Clean Role Cards */}
            <div
              role="tablist"
              aria-label="Select career role"
              className="lg:col-span-5 relative pl-6 sm:pl-7 space-y-4"
            >
              {/* Continuous Timeline Spine */}
              <div
                className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-foreground/25 dark:bg-primary/35"
                aria-hidden="true"
              />

              {experienceData.map((item) => {
                const Icon = ICONS[item.iconKey];
                const isSelected = item.id === activeExp.id;

                return (
                  <div key={item.id} className="relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-6 sm:-left-7 top-6 w-[24px] h-[24px] rounded-full border-2 border-foreground dark:border-primary flex items-center justify-center transition-transform",
                        isSelected
                          ? cn(TONE_NODE_BG[item.tone], "scale-110 shadow-[2px_2px_0px_hsl(var(--foreground)/0.8)]")
                          : "bg-card"
                      )}
                    >
                      <span
                        className={cn(
                          "w-2 h-2 rounded-full",
                          isSelected ? "bg-[#2a2620]" : "bg-foreground/35 dark:bg-primary/50"
                        )}
                      />
                    </span>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(item.id)}
                      className={cn(
                        "twin-panel w-full text-left p-4 sm:p-5 transition-colors duration-150 cursor-pointer block",
                        isSelected
                          ? "bg-[#fff3a8]/80 dark:bg-slate-800/95 border-foreground dark:border-primary"
                          : "bg-card/90 hover:bg-card"
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        {item.logo ? (
                          <div className="twin-pill w-11 h-11 bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                            <img
                              src={item.logo}
                              alt={item.company}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        ) : (
                          <div
                            className={cn(
                              "twin-pill w-11 h-11 flex items-center justify-center shrink-0",
                              TONE_BADGE_BG[item.tone]
                            )}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                        )}

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-bold text-primary">
                              {item.period}
                            </span>
                            {item.isCurrent && (
                              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                Current
                              </span>
                            )}
                          </div>

                          <h2 className="text-base sm:text-lg font-black text-foreground dark:text-slate-100 leading-snug">
                            {item.title}
                          </h2>

                          <p className="text-xs font-mono font-semibold text-muted-foreground leading-snug">
                            {item.company}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Clean Editorial Role Dossier */}
            <div className="lg:col-span-7" role="tabpanel" aria-label={activeExp.title}>
              <div className="twin-panel bg-card overflow-hidden">
                {/* Signature Colored Notebook Spine Strip */}
                <div className={cn("h-2.5 w-full border-b-2 border-foreground/75 dark:border-primary/45", TONE_ACCENT_BAR[activeExp.tone])} />

                <div className="p-6 sm:p-8 space-y-6">
                  {/* Identity Header + Minimal 3-Mode Switcher */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-foreground/15">
                    <div className="flex items-start gap-4">
                      {activeExp.logo ? (
                        <div className="twin-pill w-14 h-14 bg-white p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                          <img
                            src={activeExp.logo}
                            alt={activeExp.company}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          className={cn(
                            "twin-pill w-14 h-14 flex items-center justify-center shrink-0",
                            TONE_BADGE_BG[activeExp.tone]
                          )}
                        >
                          <ActiveIcon className="w-6 h-6" aria-hidden="true" />
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-muted border border-foreground/30 font-mono text-[10px] font-bold uppercase text-foreground">
                            {activeExp.type}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-foreground dark:text-slate-100 leading-tight">
                          {activeExp.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono font-semibold text-muted-foreground">
                          <span className="text-primary">{activeExp.company}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" aria-hidden="true" />
                            {activeExp.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3" aria-hidden="true" />
                            {activeExp.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clean 2-Tab Switcher */}
                    <div className="inline-flex p-1 rounded-xl bg-muted/60 border border-foreground/35 dark:border-primary/40 gap-1 shrink-0 self-start">
                      {(
                        [
                          { key: "summary", label: "Overview" },
                          {
                            key: "photos",
                            label:
                              activeExp.photos.length > 0
                                ? `Photos (${activeExp.photos.length})`
                                : "Photos",
                          },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveTab(tab.key)}
                          className={cn(
                            "px-3 py-1.5 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer",
                            activeTab === tab.key
                              ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border border-foreground/80 dark:border-primary shadow-[1px_2px_0px_hsl(var(--foreground)/0.75)]"
                              : "text-muted-foreground hover:text-foreground border border-transparent"
                          )}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tab 1: Clean Editorial Overview */}
                  {activeTab === "summary" && (
                    <div className="space-y-6">
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {activeExp.summary}
                      </p>

                      {/* Crisp Numbered Highlights */}
                      <ol className="space-y-3">
                        {activeExp.highlights.map((line, i) => (
                          <li
                            key={line}
                            className="flex items-start gap-3.5 text-xs sm:text-sm leading-relaxed text-foreground/85 pl-3 border-l-2 border-foreground/25 dark:border-primary/40"
                          >
                            <span className="font-mono text-xs font-bold text-primary shrink-0 mt-0.5">
                              0{i + 1}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ol>

                      {/* Unified Footer: Stack + Linked Evidence */}
                      <div className="pt-5 border-t border-foreground/15 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {activeExp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md bg-muted/65 border border-foreground/25 font-mono text-[11px] font-bold text-foreground/85"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {activeExp.proofs.length > 0 && (
                          <div className="flex flex-wrap gap-2.5">
                            {activeExp.proofs.map((proof) => (
                              <Link
                                key={proof.to}
                                to={proof.to}
                                className="twin-pill bg-background hover:bg-[#ffde59] dark:hover:bg-primary dark:hover:text-primary-foreground hover:text-[#2a2620] px-3.5 py-2 font-mono text-xs font-bold text-foreground inline-flex items-center gap-1.5"
                              >
                                <span>{proof.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Tab 2: Photos Documentation Gallery */}
                  {activeTab === "photos" && (
                    <ExperiencePhotoGallery
                      photos={activeExp.photos}
                      roleTitle={activeExp.title}
                      roleIndex={activeExp.index}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

const Experience = () => {
  return (
    <Layout>
      <ExperienceSection />
    </Layout>
  );
};

export default Experience;
