import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
  Code2,
  Download,
  Bug,
  Terminal,
  Lock,
  BarChart2,
  Mail,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { CodeExplorer } from "@/components/ui/CodeExplorer";
import {
  InventoryBarChart,
  SentimentDonutChart,
  FinancialLineChart,
} from "@/components/ui/ProjectChartThumbnail";
import { cn } from "@/lib/utils";
import { projectsData } from "../data/projectsData";

const CHART_COMPONENTS = {
  inventory: InventoryBarChart,
  sentiment: SentimentDonutChart,
  financial: FinancialLineChart,
} as const;

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentIndex = projectsData.findIndex((p) => p.id.trim() === id?.trim());
  const project = currentIndex !== -1 ? projectsData[currentIndex] : null;

  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const prevProject =
    currentIndex !== -1
      ? projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length]
      : null;
  const nextProject =
    currentIndex !== -1
      ? projectsData[(currentIndex + 1) % projectsData.length]
      : null;

  useEffect(() => {
    setActiveSlideIndex(0);
    setViewMode("preview");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  useEffect(() => {
    if (!prevProject || !nextProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowLeft") navigate(`/projects/${prevProject.id}`);
      else if (e.key === "ArrowRight") navigate(`/projects/${nextProject.id}`);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevProject, nextProject, navigate]);

  if (!project) {
    return (
      <Layout>
        <div className="container max-w-3xl mx-auto px-4 py-32 text-center">
          <div className="twin-panel bg-card p-10 space-y-6">
            <h1 className="text-2xl sm:text-3xl font-black text-foreground">Project Not Found</h1>
            <p className="text-muted-foreground">The requested project record does not exist.</p>
            <Link
              to="/"
              state={{ scrollTo: "projects" }}
              className="twin-pill bg-[#ffde59] text-[#2a2620] inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const slides =
    project.views && project.views.length > 0
      ? project.views.map((v) => ({ image: v.image, label: v.label }))
      : project.image || project.thumbnail
      ? [{ image: project.image || project.thumbnail, label: project.title }]
      : [];
  const currentSlide = slides[activeSlideIndex] || slides[0] || null;
  const ChartComponent = project.chartType ? CHART_COMPONENTS[project.chartType] : null;
  const displayIndex = String(currentIndex + 1).padStart(2, "0");
  const totalCount = String(projectsData.length).padStart(2, "0");
  const isFullStack = project.category.toLowerCase().includes("full stack");

  return (
    <Layout>
      <div className="pt-24 sm:pt-28 pb-20 w-full max-w-full overflow-x-hidden">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 space-y-8">

          {/* ── Top Action Bar ── */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              state={{ scrollTo: "projects" }}
              className="twin-pill bg-card hover:bg-[#ffde59] hover:text-[#2a2620] dark:hover:bg-primary dark:hover:text-primary-foreground inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold text-foreground"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <kbd className="px-1.5 py-0.5 bg-card border border-foreground/60 rounded text-[10px] font-bold text-foreground">
                  ←
                </kbd>
                <kbd className="px-1.5 py-0.5 bg-card border border-foreground/60 rounded text-[10px] font-bold text-foreground">
                  →
                </kbd>
                <span>navigate</span>
              </span>
              <span className="px-3 py-1 rounded-lg bg-[#fff3a8] dark:bg-slate-800 text-[#2a2620] dark:text-amber-300 border-[1.5px] border-foreground/75 font-mono text-xs font-bold">
                #{displayIndex} / {totalCount}
              </span>
            </div>
          </div>

          {/* ── Main Workspace Grid: Left Showcase Window + Right Control Panel ── */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_370px] xl:grid-cols-[minmax(0,1fr)_390px] gap-6 sm:gap-7 items-stretch w-full">

            {/* Left Showcase Window */}
            <div className="twin-panel bg-card flex flex-col min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] min-w-0 overflow-hidden group">
              <div className="h-11 px-4 border-b-2 border-foreground/75 dark:border-primary/45 bg-muted/45 dark:bg-slate-900/70 flex items-center justify-between gap-2 select-none shrink-0">
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-foreground/60" />
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-foreground/60" />
                  <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-foreground/60" />
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-card border-[1.5px] border-foreground/55 dark:border-primary/50 text-[11px] sm:text-xs font-mono font-semibold text-foreground/85 max-w-[220px] sm:max-w-xs truncate">
                  <Lock className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {project.mockupUrl
                      ? project.mockupUrl.replace(/^https?:\/\//, "")
                      : `${project.id}.app`}
                  </span>
                </div>

                <div className="flex items-center justify-end shrink-0 min-w-[56px]">
                  {slides.length > 1 && viewMode === "preview" ? (
                    <span className="px-2 py-0.5 rounded-md bg-[#fff3a8] dark:bg-slate-800 text-[#2a2620] dark:text-amber-300 border border-foreground/60 font-mono text-[10px] sm:text-[11px] font-bold">
                      {activeSlideIndex + 1} / {slides.length}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] font-bold uppercase text-muted-foreground">
                      {viewMode}
                    </span>
                  )}
                </div>
              </div>

              {viewMode === "preview" ? (
                <div className="relative w-full flex-1 min-h-0 bg-muted/35 dark:bg-slate-900/50 flex flex-col justify-between p-3 sm:p-5 overflow-hidden">
                  {currentSlide ? (
                    <>
                      <div className="relative w-full flex-1 min-h-0 flex items-center justify-center">
                        <img
                          key={currentSlide.image}
                          src={currentSlide.image}
                          alt={`${project.title} - ${currentSlide.label}`}
                          decoding="sync"
                          className="w-full h-full object-contain max-h-[340px] sm:max-h-[450px] lg:max-h-[500px] rounded-xl border border-foreground/20 bg-card select-none"
                        />

                        {slides.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
                              }}
                              aria-label="Previous image"
                              className="twin-pill absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-card/95 text-foreground flex items-center justify-center cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSlideIndex((prev) => (prev + 1) % slides.length);
                              }}
                              aria-label="Next image"
                              className="twin-pill absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-card/95 text-foreground flex items-center justify-center cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 px-1">
                        <span className="font-hand text-base sm:text-lg text-foreground leading-none">
                          {currentSlide.label}
                        </span>
                        {slides.length > 1 ? (
                          <div className="flex items-center gap-1.5">
                            {slides.map((slide, idx) => (
                              <button
                                key={slide.label}
                                type="button"
                                onClick={() => setActiveSlideIndex(idx)}
                                aria-label={`Slide ${idx + 1}: ${slide.label}`}
                                className={cn(
                                  "px-2.5 py-1 rounded-md border font-mono text-[10px] font-bold transition-colors cursor-pointer",
                                  activeSlideIndex === idx
                                    ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border-foreground/80"
                                    : "bg-card text-muted-foreground border-foreground/30 hover:text-foreground"
                                )}
                              >
                                0{idx + 1}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase">
                            preview frame
                          </span>
                        )}
                      </div>
                    </>
                  ) : ChartComponent ? (
                    <div className="w-full h-full flex items-center justify-center p-4 sm:p-8">
                      <ChartComponent className="w-full max-h-72 text-foreground" />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-muted-foreground gap-2 p-8 sm:p-12 my-auto">
                      <Terminal className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground/60" />
                      <span className="text-xs font-mono font-bold">Preview Not Available</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-1 min-h-0 flex flex-col p-2 sm:p-3 bg-muted/20">
                  <CodeExplorer
                    githubUrl={project.links?.github}
                    defaultSnippet={project.codeSnippet}
                    repoName={project.id}
                    className="border border-foreground/20 shadow-none rounded-xl flex-1 min-h-[350px] sm:min-h-[460px] lg:min-h-[500px]"
                  />
                </div>
              )}
            </div>

            {/* Right Control Panel */}
            <div className="twin-panel bg-card/95 p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold uppercase border border-foreground/40",
                      isFullStack
                        ? "bg-[#d7f5d9] text-[#14532d] dark:bg-emerald-950/70 dark:text-emerald-200"
                        : "bg-[#d6e8ff] text-[#1e3a8a] dark:bg-sky-950/70 dark:text-sky-200"
                    )}
                  >
                    {project.category}
                  </span>
                  <span className="font-hand text-base text-muted-foreground">
                    case #{displayIndex}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black text-foreground dark:text-slate-100 tracking-tight leading-tight">
                    {project.title.split("—")[0].trim()}
                  </h1>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-muted/65 text-foreground/85 border border-foreground/25"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[11px] font-mono font-bold text-muted-foreground self-center px-1">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Segmented Switcher */}
                <div className="grid grid-cols-2 p-1 bg-muted/60 rounded-xl border-[1.5px] border-foreground/75 dark:border-primary/50 text-xs font-mono font-bold gap-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("preview")}
                    className={cn(
                      "flex items-center justify-center gap-2 py-2 rounded-lg transition-colors cursor-pointer",
                      viewMode === "preview"
                        ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border border-foreground/80 shadow-[1px_2px_0px_hsl(var(--foreground)/0.75)]"
                        : "text-muted-foreground hover:text-foreground border border-transparent"
                    )}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("code")}
                    className={cn(
                      "flex items-center justify-center gap-2 py-2 rounded-lg transition-colors cursor-pointer",
                      viewMode === "code"
                        ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border border-foreground/80 shadow-[1px_2px_0px_hsl(var(--foreground)/0.75)]"
                        : "text-muted-foreground hover:text-foreground border border-transparent"
                    )}
                  >
                    <Code2 className="w-4 h-4" /> Code
                  </button>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-1">
                  {project.links?.liveDemo && project.links.liveDemo !== "#" && (
                    <a
                      href={project.links.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="twin-pill w-full py-2.5 px-4 bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground text-xs sm:text-sm font-mono font-bold flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" /> Open Live Preview
                    </a>
                  )}

                  {project.links?.github && project.links.github !== "#" && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="twin-pill w-full py-2.5 px-4 bg-[#2a2620] dark:bg-slate-800 hover:bg-[#181717] text-white text-xs sm:text-sm font-mono font-bold flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" /> View on GitHub
                    </a>
                  )}

                  {project.links?.prd && project.links.prd !== "#" && (
                    <a
                      href={project.links.prd}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="twin-pill w-full py-2.5 px-4 bg-card text-foreground hover:bg-muted text-xs sm:text-sm font-mono font-bold flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" /> Download Documentation
                    </a>
                  )}
                </div>
              </div>

              {/* Footer Controls */}
              <div className="pt-4 border-t border-foreground/15 flex items-center justify-between gap-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Bug className="w-3.5 h-3.5" />
                  <span>Report an issue</span>
                </Link>

                {prevProject && nextProject && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${prevProject.id}`)}
                      title={`Previous: ${prevProject.title}`}
                      aria-label="Previous project"
                      className="twin-pill p-2 bg-card text-foreground hover:bg-[#ffde59] hover:text-[#2a2620] dark:hover:bg-primary dark:hover:text-primary-foreground cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/projects/${nextProject.id}`)}
                      title={`Next: ${nextProject.title}`}
                      aria-label="Next project"
                      className="twin-pill p-2 bg-card text-foreground hover:bg-[#ffde59] hover:text-[#2a2620] dark:hover:bg-primary dark:hover:text-primary-foreground cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ── Case Study & Technical Breakdown ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left Column: Overview + Key Features */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              <div className="twin-panel bg-card/95 p-6 sm:p-8 space-y-3">
                <div className="flex items-center justify-between border-b border-foreground/15 pb-3">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                    OVERVIEW
                  </h2>
                  <span className="font-hand text-base text-muted-foreground">project scope</span>
                </div>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {project.features && project.features.length > 0 && (
                <div className="twin-panel bg-card/95 p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between border-b border-foreground/15 pb-3">
                    <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                      KEY FEATURES &amp; ARCHITECTURE
                    </h2>
                    <span className="font-hand text-base text-muted-foreground">
                      {project.features.length} items
                    </span>
                  </div>
                  <ol className="space-y-3">
                    {project.features.map((feature, idx) => {
                      const colonIndex = feature.indexOf(":");
                      const hasColon = colonIndex !== -1;
                      const title = hasColon ? feature.slice(0, colonIndex).trim() : "";
                      const desc = hasColon ? feature.slice(colonIndex + 1).trim() : feature;

                      return (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-xs sm:text-sm text-muted-foreground leading-relaxed p-3.5 rounded-xl bg-muted/35 dark:bg-slate-900/55 border border-foreground/20"
                        >
                          <span className="font-mono text-xs font-bold text-primary shrink-0 mt-0.5">
                            0{idx + 1}.
                          </span>
                          <div>
                            {hasColon ? (
                              <>
                                <strong className="font-bold text-foreground mr-1.5">{title}:</strong>
                                <span>{desc}</span>
                              </>
                            ) : (
                              <span>{feature}</span>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </div>

            {/* Right Column: Metrics + Architecture + Full Stack */}
            <div className="lg:col-span-4 space-y-6 min-w-0 lg:sticky lg:top-24">
              {project.metrics && project.metrics.length > 0 && (
                <div className="twin-panel bg-card/95 p-6 space-y-4">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                    KEY METRICS
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-foreground/25 bg-muted/40 dark:bg-slate-900/60 p-3 space-y-1"
                      >
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                          {metric.label}
                        </p>
                        <p className="text-sm font-black text-foreground leading-snug">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.architecture && project.architecture.length > 0 && (
                <div className="twin-panel bg-card/95 p-6 space-y-4">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                    SYSTEM LAYERS
                  </h2>
                  <div className="space-y-3">
                    {project.architecture.map((item) => (
                      <div
                        key={item.layer}
                        className="rounded-xl border border-foreground/20 bg-muted/30 dark:bg-slate-900/50 p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold uppercase text-primary">
                            {item.layer}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-muted-foreground">
                            {item.tech}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="twin-panel bg-card/95 p-6 space-y-4">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                  FULL TECH STACK
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="twin-pill bg-background px-2.5 py-1 text-xs font-mono font-bold text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {ChartComponent && (
                <div className="twin-panel bg-card/95 p-6 space-y-4">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3 flex items-center gap-2">
                    <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PERFORMANCE CHART</span>
                  </h2>
                  <div className="w-full flex items-center justify-center p-3 bg-muted/35 rounded-xl border border-foreground/20">
                    <ChartComponent className="w-full max-h-72 text-foreground" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Bottom Pagination Cards ── */}
          {prevProject && nextProject && (
            <div className="pt-8 border-t border-foreground/15">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <button
                  type="button"
                  onClick={() => navigate(`/projects/${prevProject.id}`)}
                  className="twin-panel bg-card/95 p-5 text-left group space-y-1.5 cursor-pointer"
                >
                  <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                    [← previous project]
                  </span>
                  <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary transition-colors">
                    {prevProject.title.split("—")[0].trim()}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => navigate(`/projects/${nextProject.id}`)}
                  className="twin-panel bg-card/95 p-5 text-right group space-y-1.5 cursor-pointer"
                >
                  <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                    [next project →]
                  </span>
                  <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary transition-colors">
                    {nextProject.title.split("—")[0].trim()}
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* ── Contextual CTA Panel ── */}
          <div className="twin-panel bg-[#fff3a8]/45 dark:bg-card/95 p-7 sm:p-10 text-center space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
              Want to discuss this build?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-xs sm:text-sm leading-relaxed">
              Open for data science, machine learning, and full-stack web engineering collaborations.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link
                to="/contact"
                className="twin-pill bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Get in Touch</span>
              </Link>
              <Link
                to="/"
                state={{ scrollTo: "projects" }}
                className="twin-pill bg-card text-foreground hover:bg-muted inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold"
              >
                <span>Browse All Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetail;
