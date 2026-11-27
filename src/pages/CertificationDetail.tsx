import { useParams, Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { certificationsData } from "@/data/certificationsData";
import { cn } from "@/lib/utils";

const DetailSealSvg = ({ verified }: { verified: boolean }) => (
  <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
    <circle
      cx="22"
      cy="19"
      r="13"
      className={
        verified
          ? "fill-[#ffde59] dark:fill-amber-400/90 stroke-[#2a2620]"
          : "fill-[#d6e8ff] dark:fill-sky-300/80 stroke-[#2a2620]"
      }
      strokeWidth="1.8"
    />
    <path
      d="M16 29 L13.5 40 L19.5 36.5 L22 40 L24.5 36.5 L30.5 40 L28 29"
      className={verified ? "fill-[#d9472f]" : "fill-[#2f5bd3]"}
      stroke="#2a2620"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d={verified ? "M16.5 19 L20 22.5 L27.5 15" : "M17 19 H27 M22 14 V24"}
      fill="none"
      stroke="#2a2620"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CertificationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  const currentIndex = certificationsData.findIndex((c) => c.id === id);
  const cert = currentIndex !== -1 ? certificationsData[currentIndex] : null;

  const prevCert =
    currentIndex > 0
      ? certificationsData[currentIndex - 1]
      : certificationsData[certificationsData.length - 1];
  const nextCert =
    currentIndex < certificationsData.length - 1
      ? certificationsData[currentIndex + 1]
      : certificationsData[0];

  useEffect(() => {
    setImgError(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevCert) {
        navigate(`/certifications/${prevCert.id}`);
      } else if (e.key === "ArrowRight" && nextCert) {
        navigate(`/certifications/${nextCert.id}`);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevCert, nextCert, navigate]);

  if (!cert) {
    return (
      <Layout>
        <div className="container max-w-3xl mx-auto px-4 py-32 text-center">
          <div className="twin-panel bg-card p-10 space-y-6">
            <h1 className="text-2xl sm:text-3xl font-black text-foreground">Certification Not Found</h1>
            <p className="text-muted-foreground">The requested credential record does not exist.</p>
            <Link
              to="/"
              state={{ scrollTo: "certifications" }}
              className="twin-pill bg-[#ffde59] text-[#2a2620] inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Certifications
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const hasCredential = Boolean(cert.credentialId);
  const displayIndex = String(currentIndex + 1).padStart(2, "0");
  const totalCount = String(certificationsData.length).padStart(2, "0");

  return (
    <Layout>
      <div className="pt-24 sm:pt-28 pb-20">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* ── Top Action Bar ── */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              state={{ scrollTo: "certifications" }}
              className="twin-pill bg-card hover:bg-[#ffde59] hover:text-[#2a2620] dark:hover:bg-primary dark:hover:text-primary-foreground inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Certifications</span>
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

          {/* ── Header Banner Card ── */}
          <div className="twin-panel bg-card/95 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="space-y-3 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#fff3a8] dark:bg-slate-800 text-[#2a2620] dark:text-amber-300 border border-foreground/60 dark:border-primary/60 font-mono text-xs font-bold">
                    {cert.year}
                  </span>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold uppercase border border-foreground/40",
                      hasCredential
                        ? "bg-[#d7f5d9] text-[#14532d] dark:bg-emerald-950/70 dark:text-emerald-200"
                        : "bg-[#d6e8ff] text-[#1e3a8a] dark:bg-sky-950/70 dark:text-sky-200"
                    )}
                  >
                    {hasCredential ? "Verified Credential" : "Certificate / Seminar"}
                  </span>
                  <span className="font-mono text-xs font-bold text-primary">
                    {cert.issuer}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-foreground dark:text-slate-100 tracking-tight leading-snug">
                  {cert.title}
                </h1>
              </div>

              <div className="hidden sm:flex items-center gap-2 pt-1 shrink-0">
                <DetailSealSvg verified={hasCredential} />
              </div>
            </div>
          </div>

          {/* ── Main Content Grid ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Certificate Viewer & Overview */}
            <div className="lg:col-span-8 space-y-6">
              <div className="twin-panel bg-card p-3 sm:p-5 space-y-3">
                <div className="rounded-xl border border-foreground/20 bg-muted/40 dark:bg-slate-900/60 p-3 sm:p-5 flex items-center justify-center min-h-[280px]">
                  {!imgError && cert.isImage ? (
                    <img
                      src={cert.icon}
                      alt={cert.title}
                      decoding="async"
                      className="max-h-[540px] w-auto max-w-full object-contain rounded-lg border border-foreground/20"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
                      <DetailSealSvg verified={hasCredential} />
                      <p className="text-sm font-mono font-bold">Certificate Document</p>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 px-1 text-xs">
                  <span className="font-hand text-base text-muted-foreground">
                    official document preview
                  </span>
                  <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase">
                    {cert.year} · {hasCredential ? "ID VERIFIED" : "RECORD"}
                  </span>
                </div>
              </div>

              <div className="twin-panel bg-card/95 p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between border-b border-foreground/15 pb-3">
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                    OVERVIEW
                  </h2>
                  <span className="font-hand text-base text-muted-foreground">summary</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  {cert.description}
                </p>
              </div>
            </div>

            {/* Right: Credential Metadata & Skills */}
            <div className="lg:col-span-4 space-y-6">
              <div className="twin-panel bg-card/95 p-6 space-y-4">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                  CREDENTIAL DETAILS
                </h2>

                <dl className="divide-y divide-foreground/15 text-sm">
                  <div className="py-2.5 space-y-1">
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Issuer
                    </dt>
                    <dd className="font-bold text-foreground leading-snug">{cert.issuer}</dd>
                  </div>

                  <div className="py-2.5 flex items-center justify-between gap-2">
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Year
                    </dt>
                    <dd className="font-mono font-bold text-foreground">{cert.year}</dd>
                  </div>

                  <div className="py-2.5 flex items-center justify-between gap-2">
                    <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      Status
                    </dt>
                    <dd className="font-mono text-xs font-bold text-primary">
                      {hasCredential ? "Verified" : "Recorded"}
                    </dd>
                  </div>

                  {cert.credentialId && (
                    <div className="pt-2.5 space-y-1.5">
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        Credential ID
                      </dt>
                      <dd className="font-mono text-xs font-bold text-foreground bg-muted/70 dark:bg-slate-800 border border-foreground/25 px-2.5 py-1.5 rounded-md break-all">
                        {cert.credentialId}
                      </dd>
                    </div>
                  )}
                </dl>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="twin-pill w-full bg-[#ffde59] dark:bg-primary text-[#2a2620] dark:text-primary-foreground inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    <span>Verify Official Credential</span>
                  </a>
                )}
              </div>

              <div className="twin-panel bg-card/95 p-6 space-y-4">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                  SKILLS COVERED
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="twin-pill bg-background px-2.5 py-1 text-xs font-mono font-bold text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Bottom Pagination Cards ── */}
          <div className="pt-8 border-t border-foreground/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <button
                onClick={() => navigate(`/certifications/${prevCert.id}`)}
                className="twin-panel bg-card/95 p-5 text-left group space-y-1.5 cursor-pointer"
              >
                <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                  [← previous credential]
                </span>
                <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary transition-colors">
                  {prevCert.title}
                </p>
              </button>

              <button
                onClick={() => navigate(`/certifications/${nextCert.id}`)}
                className="twin-panel bg-card/95 p-5 text-right group space-y-1.5 cursor-pointer"
              >
                <span className="font-mono text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                  [next credential →]
                </span>
                <p className="text-sm sm:text-base font-bold text-foreground truncate group-hover:text-primary transition-colors">
                  {nextCert.title}
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CertificationDetail;