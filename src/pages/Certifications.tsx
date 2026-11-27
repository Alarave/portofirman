import { Layout } from "@/components/layout/Layout";
import { certificationsData, type CertificationItem } from "@/data/certificationsData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, SortAsc, SortDesc, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useState, useRef } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

const ITEMS_PER_PAGE = 6;

type CertFilter = "All" | "Competitions" | "Courses" | "Research & DGX" | "Seminars";

const CERT_FILTERS: CertFilter[] = ["All", "Competitions", "Courses", "Research & DGX", "Seminars"];

function getCertBucket(cert: CertificationItem): Exclude<CertFilter, "All"> {
  const issuer = cert.issuer.toLowerCase();
  const title = cert.title.toLowerCase();
  if (title.includes("juara") || title.includes("peserta") || issuer.includes("usb 2026")) {
    return "Competitions";
  }
  if (issuer.includes("dicoding") || issuer.includes("udemy") || issuer.includes("sap")) {
    return "Courses";
  }
  if (title.includes("seminar") || issuer.includes("bank indonesia") || issuer.includes("unicef")) {
    return "Seminars";
  }
  return "Research & DGX";
}

const SealOrnamentSvg = ({ verified }: { verified: boolean }) => (
  <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
    <circle
      cx="18"
      cy="16"
      r="11"
      className={
        verified
          ? "fill-[#ffde59] dark:fill-amber-400/90 stroke-[#2a2620]"
          : "fill-[#d6e8ff] dark:fill-sky-300/80 stroke-[#2a2620]"
      }
      strokeWidth="1.6"
    />
    <path
      d="M13 24 L11 33 L16 30 L18 33 L20 30 L25 33 L23 24"
      className={verified ? "fill-[#d9472f]" : "fill-[#2f5bd3]"}
      stroke="#2a2620"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path
      d={verified ? "M13.5 16 L16.5 19 L22.5 13" : "M14 16 H22 M18 12 V20"}
      fill="none"
      stroke="#2a2620"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CertificationsSection = () => {
  const [selectedFilter, setSelectedFilter] = useState<CertFilter>("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredData =
    selectedFilter === "All"
      ? certificationsData
      : certificationsData.filter((cert) => getCertBucket(cert) === selectedFilter);

  const sortedData = [...filteredData].sort((a, b) => {
    const yearA = parseInt(a.year, 10);
    const yearB = parseInt(b.year, 10);
    return sortOrder === "newest" ? yearB - yearA : yearA - yearB;
  });

  const totalPages = Math.ceil(sortedData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = sortedData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    if (sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFilterChange = (filter: CertFilter) => {
    setSelectedFilter(filter);
    setCurrentPage(1);
  };

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"));
    setCurrentPage(1);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-20 md:pt-28 pb-10">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-foreground tracking-tight pt-1">
              Certifications &amp;{" "}
              <span className="relative inline-block pb-2">
                Workshops
                <svg
                  viewBox="0 0 220 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 w-full h-2.5 text-primary pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 11 C 58 4, 132 15, 217 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-normal max-w-2xl mx-auto">
              Awards, courses, and campus certificates.
            </p>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section ref={sectionRef} className="pt-4 pb-24 md:pb-32 scroll-mt-24" id="certifications-list">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter & Sorting Controls */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-10">
            <div
              role="group"
              aria-label="Filter sertifikasi berdasarkan kategori"
              className="flex flex-wrap items-center gap-2 p-1.5 bg-card rounded-xl border-2 border-foreground/80 dark:border-primary/50 shadow-[3px_4px_0px_hsl(var(--foreground)/0.8)] dark:shadow-[3px_4px_0px_hsl(var(--primary)/0.35)]"
            >
              {CERT_FILTERS.map((filter) => {
                const count =
                  filter === "All"
                    ? certificationsData.length
                    : certificationsData.filter((c) => getCertBucket(c) === filter).length;
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => handleFilterChange(filter)}
                    aria-pressed={active}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors duration-150 flex items-center gap-1.5 cursor-pointer",
                      active
                        ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground border border-foreground/80 dark:border-primary shadow-[2px_2px_0px_hsl(var(--foreground)/0.8)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60 border border-transparent"
                    )}
                  >
                    <span>{filter}</span>
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded",
                        active ? "bg-background/80 text-foreground" : "bg-muted text-muted-foreground"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#2a2620] dark:text-foreground px-2.5 py-1.5 rounded-md bg-[#fff3a8] dark:bg-muted border-[1.5px] border-foreground/75">
                {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, sortedData.length)} / {sortedData.length}
              </span>

              <button
                onClick={handleSortToggle}
                className="twin-pill flex items-center gap-2 px-4 py-1.5 text-xs font-mono font-bold bg-card text-foreground hover:bg-[#ffde59] dark:hover:bg-primary dark:hover:text-primary-foreground hover:text-[#2a2620]"
              >
                {sortOrder === "newest" ? (
                  <>
                    <SortDesc className="w-3.5 h-3.5" />
                    <span>Newest</span>
                  </>
                ) : (
                  <>
                    <SortAsc className="w-3.5 h-3.5" />
                    <span>Oldest</span>
                  </>
                )}
                <ArrowUpDown className="w-3 h-3 opacity-60" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {paginatedData.map((cert, index) => {
              const globalNum = String(startIndex + index + 1).padStart(2, "0");
              const hasCredential = Boolean(cert.credentialId);
              const tiltClass =
                index % 3 === 0
                  ? "lg:-rotate-[0.5deg]"
                  : index % 3 === 1
                    ? "lg:rotate-[0.4deg]"
                    : "lg:-rotate-[0.3deg]";

              return (
                <Link
                  key={cert.id}
                  to={`/certifications/${cert.id}`}
                  className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                >
                  <Card className={cn("twin-panel h-full flex flex-col overflow-hidden bg-card/95", tiltClass)}>
                    {/* Clean 4:3 Certificate Mat Frame (zero text overlay on image) */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-muted/45 dark:bg-slate-900/50 border-b border-foreground/15 p-2.5 flex items-center justify-center">
                      {cert.isImage && cert.icon ? (
                        <img
                          src={cert.icon}
                          alt={cert.title}
                          loading={currentPage === 1 ? "eager" : "lazy"}
                          decoding={currentPage === 1 ? "sync" : "async"}
                          className="w-full h-full object-contain rounded-md border border-foreground/15 bg-muted/20 dark:bg-slate-900/60 transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/5 rounded-md">
                          <Award className="w-14 h-14 text-primary/30" />
                        </div>
                      )}
                    </div>

                    <CardContent className="flex-1 flex flex-col justify-between p-5 gap-4">
                      <div className="space-y-3">
                        {/* Metadata & Seal Stamp Row */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-bold text-muted-foreground">
                              #{globalNum}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#fff3a8] dark:bg-slate-800 text-[#2a2620] dark:text-amber-300 border border-foreground/50 dark:border-primary/50 font-mono text-[11px] font-bold">
                              {cert.year}
                            </span>
                            <span
                              className={cn(
                                "px-2 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase border border-foreground/30",
                                hasCredential
                                  ? "bg-[#d7f5d9] text-[#14532d] dark:bg-emerald-950/70 dark:text-emerald-200"
                                  : "bg-[#d6e8ff] text-[#1e3a8a] dark:bg-sky-950/70 dark:text-sky-200"
                              )}
                            >
                              {hasCredential ? "Verified ID" : getCertBucket(cert)}
                            </span>
                          </div>
                          <SealOrnamentSvg verified={hasCredential} />
                        </div>

                        {/* Title & Issuer */}
                        <div className="space-y-1.5">
                          <h3 className="text-base sm:text-lg font-bold leading-snug text-foreground dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-2 min-h-[2.8rem]">
                            {cert.title}
                          </h3>
                          <p className="text-xs font-mono font-semibold text-muted-foreground truncate">
                            {cert.issuer}
                          </p>
                        </div>

                        {/* Compact Skills */}
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-muted/60 text-foreground/80 border border-foreground/20"
                            >
                              {skill}
                            </span>
                          ))}
                          {cert.skills.length > 3 && (
                            <span className="text-[10px] font-mono text-muted-foreground font-bold px-1 py-0.5">
                              +{cert.skills.length - 3}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Tactile Footer (no decorative arrow icon) */}
                      <div className="pt-3 border-t border-foreground/15 flex items-center justify-between gap-2">
                        <span className="font-hand text-base text-muted-foreground truncate">
                          {cert.credentialId ? `ID: ${cert.credentialId}` : "certificate record"}
                        </span>
                        <span className="font-mono text-xs font-bold text-primary shrink-0 group-hover:underline">
                          [inspect]
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center">
              <Pagination>
                <PaginationContent className="gap-2">
                  <PaginationItem>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="twin-pill bg-card gap-1 disabled:opacity-40 font-mono text-xs font-bold"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span className="hidden sm:inline">Previous</span>
                    </Button>
                  </PaginationItem>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <PaginationItem key={page}>
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        className={cn(
                          "w-9 h-9 p-0 twin-pill font-mono font-bold",
                          currentPage === page
                            ? "bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground pointer-events-none"
                            : "bg-card text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {page}
                      </Button>
                    </PaginationItem>
                  ))}

                  <PaginationItem>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="twin-pill bg-card gap-1 disabled:opacity-40 font-mono text-xs font-bold"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

const Certifications = () => {
  return (
    <Layout>
      <CertificationsSection />
    </Layout>
  );
};

export default Certifications;
