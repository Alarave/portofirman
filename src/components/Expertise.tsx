import React, { useState } from "react";
import {
  Cpu,
  Database,
  Layers,
  GraduationCap,
  Globe,
  Terminal,
  Activity,
  Workflow,
  Server,
  Code2,
  CheckCircle2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import gunadarmaLogo from "@/assets/logo/gunadarma_logo.jpg";
import sman5Logo from "@/assets/logo/sman5_logo.png";
import { SkillsShowcase } from "@/components/ui/skills-showcase";

const languages = [
  { name: "Indonesian", level: 100, proficiency: "Native / Fluent", flag: "🇮🇩" },
  { name: "English", level: 75, proficiency: "Professional Working", flag: "🇺🇸" },
];

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoCard: React.FC<BentoCardProps> = ({ children, className = "", delay = 0 }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative rounded-3xl border border-border/70 dark:border-white/[0.08] bg-card/70 dark:bg-[#0c0e12]/80 backdrop-blur-md p-6 sm:p-8 lg:p-9 overflow-hidden transition-all duration-300 hover:border-primary/40 dark:hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5",
        className
      )}
    >
      {/* Interactive cursor spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary) / 0.12), transparent 75%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col justify-between h-full">
        {children}
      </div>
    </motion.div>
  );
};

export const Expertise: React.FC = () => {
  return (
    <section className="py-28 sm:py-36 bg-background space-y-16 sm:space-y-24" id="expertise">
      {/* ── CORE EXPERTISE (AGENCY-GRADE BENTO GRID) ── */}
      <div className="container px-4 mx-auto">
        {/* Section Header with Engineering Coordinates */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              SYSTEM CAPABILITIES &amp; ARCHITECTURE
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
              Core Technical Expertise
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Production-grade technical capabilities grounded in supercomputing laboratory research, deterministic statistical modeling, and full-stack software systems.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground self-start md:self-end bg-muted/40 border border-border/40 px-3.5 py-2 rounded-xl">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span>ENV: PRODUCTION · VERIFIED</span>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Bento 1: Deep Learning & HPC Systems (Wide Col 7) */}
          <BentoCard className="lg:col-span-7 flex flex-col justify-between" delay={0.05}>
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[11px] font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>NVIDIA DGX A100 · 8x SXM4</span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform duration-300">
                  <Cpu className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                Deep Learning &amp; HPC Systems
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                Hardware-accelerated machine learning on enterprise supercomputing infrastructure. Specializing in multi-GPU distributed training, loss surface optimization, and high-throughput model inferencing.
              </p>

              {/* Recessed Telemetry Box */}
              <div className="my-5 rounded-2xl border border-border/60 bg-muted/30 dark:bg-black/40 p-4 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-border/40 text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-primary" />
                    <span>dgx-a100.gunadarma.ac.id</span>
                  </div>
                  <span className="text-emerald-500 font-semibold">400 Gb/s InfiniBand</span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <p className="text-muted-foreground uppercase text-[10px] tracking-wider">Architecture</p>
                    <p className="font-semibold text-foreground">8x A100-SXM4 (640GB VRAM)</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase text-[10px] tracking-wider">Interconnect</p>
                    <p className="font-semibold text-foreground">NVLink 600 GB/s Bi-dir</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase text-[10px] tracking-wider">Compute Precision</p>
                    <p className="font-semibold text-foreground">TF32 / FP16 Tensor Cores</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground uppercase text-[10px] tracking-wider">Distributed Stack</p>
                    <p className="font-semibold text-foreground">PyTorch DDP + FlashAttention</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Concrete Highlight Rows */}
            <div className="space-y-2.5 pt-4 border-t border-border/50">
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] font-bold shrink-0 mt-0.5">HPC</span>
                <span>Supercomputer workload orchestration, CUDA memory allocation, and kernel optimization</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] font-bold shrink-0 mt-0.5">MODELS</span>
                <span>Anti-Leakage CEEMDAN signal decomposition, Transformers, CNNs, and multimodal grounding</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] font-bold shrink-0 mt-0.5">MENTOR</span>
                <span>DGX Laboratory Assistant guiding 100+ students in practical deep learning model training</span>
              </div>
            </div>
          </BentoCard>

          {/* Bento 2: Predictive Analytics & Statistical Engines (Col 5) */}
          <BentoCard className="lg:col-span-5 flex flex-col justify-between" delay={0.15}>
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-mono text-[11px] font-semibold tracking-wide">
                  <Activity className="w-3.5 h-3.5 text-blue-500" />
                  <span>CRISP-DM CYCLE</span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform duration-300">
                  <Database className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                Predictive Analytics &amp; Statistical Engines
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                Building deterministic calculation pipelines, leakage-free time-series models, and empirical statistical benchmarks.
              </p>

              {/* Inset Math / Formula Box */}
              <div className="my-5 rounded-2xl border border-border/60 bg-muted/30 dark:bg-black/40 p-4 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-border/40 text-[11px] text-muted-foreground">
                  <span className="font-semibold text-primary">WHO LMS Growth Engine</span>
                  <span className="text-[10px] bg-primary/10 px-2 py-0.5 rounded text-primary font-mono">SD [-3, +3]</span>
                </div>
                <div className="bg-background/80 rounded-lg p-2.5 border border-border/40 text-center font-mono text-[11px] text-foreground font-semibold">
                  Z = [((X / M)^L) - 1] / (L · S)
                </div>
                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-muted-foreground">Diebold-Mariano Test</span>
                  <span className="font-bold text-emerald-500 font-mono">p &lt; 0.05 (Sig.)</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">MDA Directional Accuracy</span>
                  <span className="font-bold text-primary font-mono">64.2%</span>
                </div>
              </div>
            </div>

            {/* Concrete Highlight Rows */}
            <div className="space-y-2.5 pt-4 border-t border-border/50">
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 font-mono text-[10px] font-bold shrink-0 mt-0.5">LEAKAGE-FREE</span>
                <span>Anti-Leakage split protocol: dataset partitioned strictly before signal decomposition</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 font-mono text-[10px] font-bold shrink-0 mt-0.5">HEALTH</span>
                <span>Deterministic WHO anthropometric classification engine deployed for Posyandu Kenanga</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-foreground/90 font-medium">
                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 font-mono text-[10px] font-bold shrink-0 mt-0.5">TABULAR SOTA</span>
                <span>Benchmarking gradient boosting against deep tabular models (CatBoost vs TabPFN)</span>
              </div>
            </div>
          </BentoCard>

          {/* Bento 3: Full-Stack Systems & Production Architecture (Panoramic Col 12) */}
          <BentoCard className="lg:col-span-12 flex flex-col justify-between" delay={0.25}>
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 font-mono text-[11px] font-semibold tracking-wide">
                  <Layers className="w-3.5 h-3.5 text-violet-500" />
                  <span>MODULAR MONOLITH &amp; PRODUCTION UX</span>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform duration-300">
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                Full-Stack Systems &amp; Production Architecture
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl mb-6">
                Translating data science engines into resilient, responsive web applications with strict schema integrity, role-based access control, and automated document delivery pipelines.
              </p>

              {/* 3-Column Architecture Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 my-4">
                <div className="rounded-2xl border border-border/60 bg-muted/20 dark:bg-black/30 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <Server className="w-4 h-4 text-primary" />
                    <span>01. Backend &amp; Data Contracts</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Laravel 11 / PHP 8.2 &amp; Node.js REST services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Relational schemas (PostgreSQL / MySQL) with ACID integrity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Role-based access control (RBAC) &amp; automated audit logging</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border/60 bg-muted/20 dark:bg-black/30 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <Code2 className="w-4 h-4 text-primary" />
                    <span>02. Frontend &amp; Interaction Engine</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>React 18, TypeScript 5.8, Tailwind CSS, shadcn/ui</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Route-level code splitting &amp; Framer Motion micro-animations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>WCAG AA accessibility, keyboard navigation &amp; dark mode</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-border/60 bg-muted/20 dark:bg-black/30 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                    <Workflow className="w-4 h-4 text-primary" />
                    <span>03. Automation &amp; Deliverables</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-2 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Server-side PDF generation &amp; batch Excel export engines</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Asynchronous worker queues &amp; transaction lifecycle control</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>Interactive analytical dashboards (Chart.js &amp; Recharts)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* ── TECH STACK & TOOLS ── */}
      <div className="container px-4 mx-auto pt-16 sm:pt-24 space-y-10 sm:space-y-14">
        <div className="max-w-2xl">
          <h3 className="text-2xl sm:text-3.5xl font-black text-foreground tracking-tight">Tech Stack & Tools</h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">Languages, frameworks, and tools I use to bring ideas to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {[
            {
              title: "DATA SCIENCE & MACHINE LEARNING",
              skills: [
                { name: "Python", icon: "devicon-python-plain text-[#3776AB]" },
                { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain text-[#F7931E]" },
                { name: "PyTorch", icon: "devicon-pytorch-original text-[#EE4C2C]" },
                { name: "TensorFlow", icon: "devicon-tensorflow-line text-[#FF6F00]" },
                { name: "Pandas", icon: "devicon-pandas-plain text-[#150458]" },
                { name: "NumPy", icon: "devicon-numpy-plain text-[#013243]" },
                { name: "Keras", icon: "devicon-keras-plain text-[#D00000]" },
                { name: "Flask", icon: "devicon-flask-original text-[#000000] dark:text-white" },
                { name: "FastAPI", icon: "devicon-fastapi-plain text-[#009688]" },
                { name: "Docker", icon: "devicon-docker-plain text-[#2496ED]" },
                { name: "Streamlit", icon: "devicon-streamlit-plain text-[#FF4B4B]" },
                { name: "Jupyter", icon: "devicon-jupyter-plain text-[#F37626]" },
                { name: "Anaconda", icon: "devicon-anaconda-original text-[#44A833]" },
                { name: "Kaggle", icon: "devicon-kaggle-original text-[#20BEFF]" },
              ]
            },
            {
              title: "DATABASES & ANALYTICS",
              skills: [
                { name: "PostgreSQL", icon: "devicon-postgresql-plain text-[#4169E1]" },
                { name: "MongoDB", icon: "devicon-mongodb-plain text-[#47A248]" },
                { name: "MySQL", icon: "devicon-mysql-original text-[#4479A1]" },
                { name: "Google BigQuery", icon: "devicon-googlecloud-plain text-[#4285F4]" },
              ]
            },
            {
              title: "WEB DEVELOPMENT",
              skills: [
                { name: "HTML5", icon: "devicon-html5-plain text-[#E34F26]" },
                { name: "JavaScript", icon: "devicon-javascript-plain text-[#F7DF1E]" },
                { name: "TypeScript", icon: "devicon-typescript-plain text-[#3178C6]" },
                { name: "React", icon: "devicon-react-original text-[#61DAFB]" },
                { name: "Tailwind CSS", icon: "devicon-tailwindcss-original text-[#06B6D4]" },
                { name: "Bootstrap", icon: "devicon-bootstrap-plain text-[#7952B3]" },
                { name: "PHP", icon: "devicon-php-plain text-[#777BB4]" },
                { name: "Laravel", icon: "devicon-laravel-original text-[#FF2D20]" },
              ]
            },
            {
              title: "PRODUCT MANAGEMENT",
              skills: [
                { name: "Jira", icon: "devicon-jira-plain text-[#0052CC]" },
                { name: "Figma", icon: "devicon-figma-plain text-[#F24E1E]" },
                { name: "Trello", icon: "devicon-trello-plain text-[#0079BF]" },
                { name: "Notion", icon: "devicon-notion-plain text-[#000000] dark:text-white" },
                { name: "Asana", icon: "devicon-asana-plain text-[#FC636B]" },
              ]
            }
          ].map((cat) => (
            <div key={cat.title} className="p-6 rounded-2xl border border-border/20 bg-card/20 backdrop-blur-sm space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><polyline points="20 6 9 17 4 12" /></svg>
                {cat.title}
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-background border border-border/40 text-xs sm:text-sm font-semibold text-foreground/90 shadow-sm hover:border-primary/30 transition-all">
                    <i className={`${skill.icon} text-base`} />
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── EDUCATION SECTION ── */}
      <div className="container px-4 mx-auto pt-4 sm:pt-8 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-foreground tracking-tight">Education</h3>
            <p className="text-xs text-muted-foreground">Academic background & qualifications</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              className="group relative p-5 sm:p-6 rounded-2xl border border-border/20 bg-card/20 backdrop-blur-sm hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white flex items-center justify-center p-2.5 border border-border/80 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <img src={edu.logo} alt={edu.school} className="w-full h-full object-contain" />
                </div>

                <div className="flex-1 space-y-2 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {edu.school}
                    </h4>
                    <Badge className="bg-primary/10 text-primary border-0 font-bold tracking-wider text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full">
                      {edu.year}
                    </Badge>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-primary/90">{edu.sub}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">{edu.desc}</p>

                  <div className="pt-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border/40">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{edu.statsLabel}:</span>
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="container px-4 mx-auto pt-6 sm:pt-10 space-y-6 sm:space-y-8"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-foreground tracking-tight">Languages</h3>
            <p className="text-xs text-muted-foreground">Linguistic proficiency</p>
          </div>
        </div>

        <div className="max-w-xl">
          <SkillsShowcase items={languages} />
        </div>
      </motion.div>
    </section>
  );
};

export default Expertise;
