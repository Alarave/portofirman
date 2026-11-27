import { Layout } from "@/components/layout/Layout";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { useState, useMemo } from "react";
import { projectsSummary } from "../data/projectsSummary";
import { cn } from "@/lib/utils";

export const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projectsSummary.map((p) => p.category)))],
    []
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: projectsSummary.length };
    for (const p of projectsSummary) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? projectsSummary
        : projectsSummary.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="projects" className="pt-24 md:pt-32 pb-24 md:pb-32 min-h-[600px] relative overflow-x-clip">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        {/* ── Title & Intro ── */}
        <div className="text-center space-y-4 mb-14 max-w-3xl mx-auto">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-tight">
              Featured{" "}
              <span className="relative inline-block pb-3">
                Projects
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
              Selected AI and web projects with source code and results.
            </p>
          </div>
        </div>

        {/* ── Header & Tactile Segmented Switcher ── */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-foreground tracking-tight">System &amp; AI Catalog</h2>
              <span
                aria-live="polite"
                className="font-mono text-xs font-bold text-[#2a2620] dark:text-foreground px-2.5 py-1 rounded-md bg-[#d6e8ff] dark:bg-muted border-[1.5px] border-foreground/75"
              >
                {filteredProjects.length} / {projectsSummary.length} items
              </span>
            </div>

            {/* TwinDesk Tactile Segmented Desk Switcher */}
            <div
              role="group"
              aria-label="Filter proyek berdasarkan kategori"
              className="flex flex-wrap items-center gap-2 p-2 bg-card/90 rounded-xl border-2 border-foreground/80 dark:border-primary/50 shadow-[3px_4px_0px_hsl(var(--foreground)/0.8)] dark:shadow-[3px_4px_0px_hsl(var(--primary)/0.35)]"
            >
              {categories.map((cat) => {
                const count = categoryCounts[cat] ?? 0;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isSelected}
                    className={cn(
                      "px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-mono font-bold transition-colors duration-150 flex items-center gap-2 cursor-pointer",
                      isSelected
                        ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border border-foreground/80 dark:border-primary shadow-[2px_2px_0px_hsl(var(--foreground)/0.8)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <span>{cat}</span>
                    <span
                      className={cn(
                        "font-mono text-[10px] px-1.5 py-0.5 rounded-md transition-colors",
                        isSelected
                          ? "bg-background/80 text-foreground font-bold"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  technologies={project.technologies}
                  thumbnail={project.thumbnail}
                  chartType={project.chartType}
                  metrics={project.metrics}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card/80 rounded-[2rem] border-2 border-border/60">
              <span className="font-hand text-3xl text-muted-foreground block mb-2">Belum ada proyek di kategori ini</span>
              <p className="text-muted-foreground text-sm font-mono mb-4">No matching records found.</p>
              <button
                onClick={() => setSelectedCategory("All")}
                className="font-mono text-xs px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                Reset Filter to All
              </button>
            </div>
          )}
        </div>
      </section>
  );
};

const Projects = () => {
  return (
    <Layout>
      <ProjectsSection />
    </Layout>
  );
};

export default Projects;
