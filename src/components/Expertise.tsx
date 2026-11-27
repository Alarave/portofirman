import React from "react";
import {
  ArrowUpRight,
  Link2,
  ScanFace,
  BoxSelect,
  Trees,
  Layers,
  SlidersHorizontal,
  BarChart3,
  Database,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

import gunadarmaLogo from "@/assets/logo/gunadarma_logo.jpg";
import sman5Logo from "@/assets/logo/sman5_logo.png";
import { SkillsShowcase } from "@/components/ui/skills-showcase";
import { ExpertiseIllustration } from "@/components/ui/ExpertiseIllustration";
import { expertiseTracks } from "@/data/expertiseData";

const languages = [
  {
    name: "Indonesian",
    level: 100,
    proficiency: "Native / Fluent",
    flag: "ID",
    code: "ID" as const,
    cefr: "NATIVE",
    contextNote: "daily work, academic papers & formal specs",
  },
  {
    name: "English",
    level: 75,
    proficiency: "Professional Working",
    flag: "US",
    code: "US" as const,
    cefr: "B2+",
    contextNote: "technical docs, research & code reviews",
  },
];

const panelVariants = {
  hidden: { opacity: 1, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.35,
    },
  }),
};

export const Expertise: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 space-y-16 sm:space-y-24" id="expertise">
      {/* ── CORE EXPERTISE (TWINDESK BLUEPRINT PANELS) ── */}
      <div className="py-10 sm:py-16">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-14">
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-tight">
              Core{" "}
              <span className="relative inline-block pb-2">
                Expertise
                <svg
                  viewBox="0 0 220 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 w-full h-2.5 text-primary pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 13 C 55 6, 125 16, 217 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
              My main focus areas and the projects behind them.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 sm:gap-8 items-stretch">
            {expertiseTracks.map((track, idx) => (
              <motion.div
                key={track.index}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                variants={panelVariants}
                className="flex"
              >
                <div
                  className={`twin-panel bg-card p-4 sm:p-5 flex flex-col justify-between gap-5 w-full ${track.tiltClass}`}
                >
                  <div className="space-y-4">
                    <ExpertiseIllustration variant={track.variant} index={track.index} />

                    <div className="space-y-2 px-1">
                      <h3 className="text-xl sm:text-2xl font-black tracking-tight text-foreground">
                        {track.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {track.summary}
                      </p>
                      <div className="pt-1">
                        <span className="text-xs font-mono font-bold text-primary inline-block">
                          {track.highlightLabel}
                        </span>
                      </div>
                    </div>

                    {/* Structured Blueprint Spec Block */}
                    <div className="rounded-xl border border-foreground/20 bg-muted/35 dark:bg-slate-900/55 divide-y divide-foreground/15 text-xs">
                      <div className="grid grid-cols-[62px_1fr] gap-2.5 p-3 items-baseline">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                          Output
                        </span>
                        <span className="text-foreground/90 leading-relaxed font-medium">
                          {track.deliverables}
                        </span>
                      </div>
                      <div className="grid grid-cols-[62px_1fr] gap-2.5 p-3 items-start">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground pt-1">
                          Stack
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {track.stack.split(",").map((tool) => (
                            <span
                              key={tool.trim()}
                              className="px-2 py-0.5 rounded bg-card border border-foreground/25 font-mono text-[11px] font-bold text-foreground/90"
                            >
                              {tool.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {track.proofs.map((proof) => (
                      <Link
                        key={proof.projectId}
                        to={`/projects/${proof.projectId}`}
                        className="twin-pill bg-background hover:bg-[#ffde59] dark:hover:bg-primary dark:hover:text-primary-foreground hover:text-[#2a2620] px-2.5 py-2 font-mono text-[11px] font-bold text-foreground inline-flex items-center justify-between gap-1.5 min-w-0"
                        title={`View case study: ${proof.label}`}
                      >
                        <span className="truncate">{proof.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TECH STACK & TOOLS ── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-10 sm:space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Tech Stack &amp; Tools
          </h3>
          <p className="text-base sm:text-lg text-muted-foreground">
            Languages and frameworks I use in my projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {(
            [
              {
                title: "AI, LLM & COMPUTER VISION",
                skills: [
                  { name: "PyTorch", icon: "devicon-pytorch-original text-[#EE4C2C]" },
                  { name: "TensorFlow", icon: "devicon-tensorflow-line text-[#FF6F00]" },
                  { name: "Keras", icon: "devicon-keras-plain text-[#D00000]" },
                  { name: "Hugging Face", icon: "devicon-huggingface-plain text-[#FFD21E]" },
                  { name: "LangChain", fallbackIcon: Link2, fallbackClass: "text-[#1C3C3C] dark:text-emerald-400" },
                  { name: "OpenCV", icon: "devicon-opencv-plain text-[#5C3EE8]" },
                  { name: "MediaPipe", fallbackIcon: ScanFace, fallbackClass: "text-[#0097A7]" },
                  { name: "YOLOv11", fallbackIcon: BoxSelect, fallbackClass: "text-[#2563EB]" },
                ],
              },
              {
                title: "DATA SCIENCE & TABULAR ML",
                skills: [
                  { name: "Python", icon: "devicon-python-plain text-[#3776AB]" },
                  { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain text-[#F7931E]" },
                  { name: "XGBoost", fallbackIcon: Trees, fallbackClass: "text-[#16A34A]" },
                  { name: "CatBoost", fallbackIcon: Layers, fallbackClass: "text-[#D97706]" },
                  { name: "Optuna", fallbackIcon: SlidersHorizontal, fallbackClass: "text-[#2563EB]" },
                  { name: "SHAP", fallbackIcon: BarChart3, fallbackClass: "text-[#EC4899]" },
                  { name: "Pandas", icon: "devicon-pandas-plain text-[#150458] dark:text-indigo-300" },
                  { name: "NumPy", icon: "devicon-numpy-plain text-[#013243] dark:text-sky-300" },
                  { name: "Jupyter", icon: "devicon-jupyter-plain text-[#F37626]" },
                ],
              },
              {
                title: "SERVING, VECTOR & DATABASES",
                skills: [
                  { name: "FastAPI", icon: "devicon-fastapi-plain text-[#009688]" },
                  { name: "Flask", icon: "devicon-flask-original text-[#000000] dark:text-white" },
                  { name: "Docker", icon: "devicon-docker-plain text-[#2496ED]" },
                  { name: "Streamlit", icon: "devicon-streamlit-plain text-[#FF4B4B]" },
                  { name: "FAISS", fallbackIcon: Database, fallbackClass: "text-[#2563EB]" },
                  { name: "PostgreSQL", icon: "devicon-postgresql-plain text-[#4169E1]" },
                  { name: "MySQL", icon: "devicon-mysql-original text-[#4479A1]" },
                  { name: "MongoDB", icon: "devicon-mongodb-plain text-[#47A248]" },
                  { name: "Git", icon: "devicon-git-plain text-[#F05032]" },
                  { name: "Linux", icon: "devicon-linux-plain text-[#333333] dark:text-slate-200" },
                ],
              },
              {
                title: "FULL-STACK WEB & TOOLING",
                skills: [
                  { name: "React", icon: "devicon-react-original text-[#61DAFB]" },
                  { name: "TypeScript", icon: "devicon-typescript-plain text-[#3178C6]" },
                  { name: "Tailwind CSS", icon: "devicon-tailwindcss-original text-[#06B6D4]" },
                  { name: "Laravel", icon: "devicon-laravel-original text-[#FF2D20]" },
                  { name: "PHP", icon: "devicon-php-plain text-[#777BB4]" },
                  { name: "Rust", icon: "devicon-rust-original text-[#CE422B] dark:text-orange-400" },
                  { name: "Figma", icon: "devicon-figma-plain text-[#F24E1E]" },
                  { name: "Jira", icon: "devicon-jira-plain text-[#0052CC]" },
                ],
              },
            ] as Array<{
              title: string;
              skills: Array<{
                name: string;
                icon?: string;
                fallbackIcon?: LucideIcon;
                fallbackClass?: string;
              }>;
            }>
          ).map((cat) => (
            <div key={cat.title} className="twin-panel p-6 bg-card/95 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary border-b border-foreground/15 pb-3">
                {cat.title}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => {
                  const FallbackIcon = skill.fallbackIcon;
                  return (
                    <div
                      key={skill.name}
                      className="twin-pill inline-flex items-center gap-2 px-3 py-1.5 bg-background text-xs sm:text-sm font-semibold text-foreground/90"
                    >
                      {skill.icon ? (
                        <i className={`${skill.icon} text-base`} aria-hidden="true" />
                      ) : FallbackIcon ? (
                        <FallbackIcon className={`w-4 h-4 shrink-0 ${skill.fallbackClass ?? "text-primary"}`} aria-hidden="true" />
                      ) : null}
                      {skill.name}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── EDUCATION SECTION ── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Education
          </h3>
          <p className="text-base sm:text-lg text-muted-foreground">
            Academic background &amp; qualifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              school: "Gunadarma University",
              sub: "Bachelor of Information Systems",
              year: "2023 — Present",
              desc: "Specializing in Data Science and ERP Systems. Maintaining a high academic standing with multiple project implementations in SAP S/4HANA and Python-based analytics.",
              statsLabel: "Cumulative GPA",
              statsVal: "3.88",
              logo: gunadarmaLogo,
            },
            {
              school: "SMA Negeri 5 Jakarta",
              sub: "Natural Sciences (IPA)",
              year: "2020 — 2023",
              desc: "Developed strong analytical thinking and mathematical foundation. Active in technology and science extracurriculars.",
              statsLabel: "Avg. Score",
              statsVal: "89.67",
              logo: sman5Logo,
            },
          ].map((edu) => (
            <div
              key={edu.school}
              className="twin-panel group relative p-5 sm:p-6 bg-card/95"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white flex items-center justify-center p-2 border-2 border-foreground/75 shadow-[2px_3px_0px_hsl(var(--foreground)/0.75)] shrink-0">
                  <img src={edu.logo} alt={edu.school} className="w-full h-full object-contain" />
                </div>

                <div className="flex-1 space-y-2 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-bold text-foreground dark:text-slate-100 group-hover:text-primary transition-colors">
                      {edu.school}
                    </h4>
                    <Badge className="bg-[#d6e8ff] dark:bg-primary/20 text-[#2a2620] dark:text-primary border border-foreground/40 font-mono font-bold tracking-wider text-[10px] sm:text-xs px-2.5 py-0.5 rounded-md">
                      {edu.year}
                    </Badge>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-primary/90">{edu.sub}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">{edu.desc}</p>

                  <div className="pt-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/60 border border-foreground/25">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">{edu.statsLabel}:</span>
                      <span className="text-xs sm:text-sm font-black text-foreground font-mono">{edu.statsVal}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── LANGUAGES SECTION ── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-8 space-y-8 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Languages
          </h3>
          <p className="text-base sm:text-lg text-muted-foreground">
            Languages I use at work and study.
          </p>
        </div>

        <SkillsShowcase items={languages} />
      </div>
    </section>
  );
};

export default Expertise;
