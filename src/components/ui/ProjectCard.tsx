import { memo } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  InventoryBarChart,
  SentimentDonutChart,
  FinancialLineChart,
} from "@/components/ui/ProjectChartThumbnail";

interface Metric {
  label: string;
  value: string;
  color: string;
}

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  thumbnail?: string;
  image?: string;
  links?: {
    liveDemo?: string;
    github?: string;
  };
  chartType?: "inventory" | "sentiment" | "financial" | null;
  metrics?: Metric[];
}

/** TwinDesk highlighter marker tokens for category badges */
const categoryHighlightStyle: Record<string, string> = {
  "Data Science": "bg-[#ffde59]/35 dark:bg-[#ffde59]/25 text-[#735100] dark:text-[#ffe066] border-[#ffde59]/50",
  "Machine Learning": "bg-[#8ce296]/35 dark:bg-[#8ce296]/25 text-[#14532d] dark:text-[#a3f0ac] border-[#8ce296]/50",
  "Full Stack Development": "bg-[#8cbeff]/35 dark:bg-[#8cbeff]/25 text-[#1e3a8a] dark:text-[#b8d6ff] border-[#8cbeff]/50",
  "AI Engineer": "bg-[#c4a0ff]/35 dark:bg-[#c4a0ff]/25 text-[#581c87] dark:text-[#dfccff] border-[#c4a0ff]/50",
  "Product Management": "bg-[#ff92ba]/35 dark:bg-[#ff92ba]/25 text-[#831843] dark:text-[#ffb3ce] border-[#ff92ba]/50",
  "Business Intelligence": "bg-[#ffde59]/35 dark:bg-[#ffde59]/25 text-[#735100] dark:text-[#ffe066] border-[#ffde59]/50",
  "SAP/ERP": "bg-[#8ce296]/35 dark:bg-[#8ce296]/25 text-[#14532d] dark:text-[#a3f0ac] border-[#8ce296]/50",
};

/** Category → gradient mapping for chart placeholder backgrounds */
const categoryGradient: Record<string, string> = {
  "Data Science": "from-palette-primary/15 via-palette-light/10 to-background",
  "AI Engineer": "from-palette-dark/20 via-palette-primary/10 to-background",
  "Product Management": "from-palette-primary/10 via-palette-lightest/30 to-background",
  "Business Intelligence": "from-palette-light/20 via-primary/10 to-background",
  "SAP/ERP": "from-palette-dark/15 via-palette-light/10 to-background",
};

export const ProjectCard = memo(function ProjectCard({
  id,
  title,
  description,
  category,
  technologies,
  thumbnail,
  chartType,
  metrics,
}: ProjectCardProps) {
  const gradient = categoryGradient[category] ?? "from-muted to-background";
  const highlightClass =
    categoryHighlightStyle[category] ??
    "bg-[#ffde59]/30 dark:bg-[#ffde59]/20 text-[#735100] dark:text-[#ffe066] border-[#ffde59]/40";

  const renderThumbnail = () => {
    if (thumbnail) {
      return (
        <img
          src={thumbnail}
          alt={`${title} - project screenshot`}
          width={640}
          height={360}
          decoding="async"
          loading="lazy"
          className="w-full h-full object-contain p-2"
        />
      );
    }

    // Inline SVG chart for projects without screenshots
    const chartClass = "w-full h-full p-4 text-foreground";
    if (chartType === "inventory") {
      return (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center p-2`}>
          <InventoryBarChart className={chartClass} />
        </div>
      );
    }
    if (chartType === "sentiment") {
      return (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center p-2`}>
          <SentimentDonutChart className={chartClass} />
        </div>
      );
    }
    if (chartType === "financial") {
      return (
        <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center p-2`}>
          <FinancialLineChart className={chartClass} />
        </div>
      );
    }

    // Generic fallback
    return (
      <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${gradient}`}>
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
          [System Architecture]
        </span>
      </div>
    );
  };

  return (
    <Link
      to={`/projects/${id}`}
      className="group h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl block"
      aria-label={`View details for ${title}`}
    >
      <Card className="twin-panel h-full flex flex-col overflow-hidden bg-card/95">
        {/* Thumbnail / Chart Container */}
        <div className="aspect-video w-full overflow-hidden bg-muted/30 relative border-b border-foreground/15 flex items-center justify-center">
          {renderThumbnail()}
        </div>

        <CardHeader className="pb-2 pt-4 px-5 space-y-2">
          {/* TwinDesk Highlighter Category Badge (di luar gambar agar tidak menutupi navbar mockup) */}
          <div>
            <span
              className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold font-mono tracking-tight border",
                highlightClass
              )}
            >
              {category}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col gap-3 pt-0 px-5 pb-5">
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Performance metrics with JetBrains Mono font */}
          {metrics && metrics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 my-0.5">
              {metrics.slice(0, 3).map((m) => (
                <div
                  key={m.label}
                  className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/70 dark:bg-muted/40 border border-foreground/25 font-mono text-xs"
                >
                  <span className={cn("font-bold", m.color || "text-primary")}>{m.value}</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-auto pt-3 border-t border-foreground/15 space-y-3">
            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-1.5">
              {technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2 py-0.5 bg-muted/60 text-muted-foreground rounded-md border border-foreground/20 transition-colors group-hover:border-foreground/40"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 3 && (
                <span className="text-[11px] font-mono px-2 py-0.5 bg-muted/60 text-muted-foreground rounded-md border border-foreground/20">
                  +{technologies.length - 3}
                </span>
              )}
            </div>

            {/* CTA Footer: Anti-slop zero-icon typography */}
            <div className="flex items-center justify-between pt-1">
              <span className="font-hand text-base text-muted-foreground/80 group-hover:text-primary transition-colors rotate-[-1deg]">
                inspect architecture &amp; code
              </span>
              <span className="text-xs font-mono font-bold text-primary group-hover:underline">
                [read case study]
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
});
