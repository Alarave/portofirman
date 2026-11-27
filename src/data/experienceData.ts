import hpcUgLogo from "@/assets/logo/hpc-ug.webp";
import pegadaianLogo from "@/assets/logo/pegadaian.webp";
import sman5Logo from "@/assets/logo/sman5_logo.png";

export type ExperienceTrackColor = "yellow" | "green" | "blue";

export interface ExperienceAllocation {
  label: string;
  pct: number;
  tone: "yellow" | "blue" | "green" | "pink";
}

export interface ExperienceProof {
  label: string;
  to: string;
}

export interface ExperiencePhoto {
  src: string;
  caption: string;
  date?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  company: string;
  location: string;
  period: string;
  durationLabel: string;
  isCurrent: boolean;
  type: string;
  iconKey: "dgx" | "data" | "leadership";
  logo?: string;
  tone: ExperienceTrackColor;
  summary: string;
  highlights: string[];
  highlightNotes: string[];
  allocations: ExperienceAllocation[];
  tags: string[];
  artifactTitle: string;
  artifactSubtitle: string;
  proofs: ExperienceProof[];
  /**
   * Cara menambahkan foto dokumentasi nanti:
   * 1. Simpan foto di src/assets/experience/ (misal dgx-lab-1.webp)
   * 2. Import di atas file ini: import dgxLab1 from "@/assets/experience/dgx-lab-1.webp";
   * 3. Isi array photos: [{ src: dgxLab1, caption: "Sesi praktikum DGX A100", date: "Mar 2026" }]
   */
  photos: ExperiencePhoto[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "dgx-practicum-assistant",
    index: "01",
    title: "DGX Practicum Assistant",
    shortTitle: "HPC DGX Lab",
    company: "Universitas Gunadarma",
    location: "Depok, Indonesia",
    period: "Feb 2026 - Present",
    durationLabel: "Current",
    isCurrent: true,
    type: "Teaching Assistant",
    iconKey: "dgx",
    logo: hpcUgLogo,
    tone: "yellow",
    summary:
      "Runs hands-on deep learning practicum sessions on NVIDIA DGX A100 nodes for fourth-year students.",
    highlights: [
      "Debug CUDA out-of-memory errors, dataloader bottlenecks, and tensor shape mismatches live in lab.",
      "Demonstrate CNN, GAN, and LSTM training scripts with anti-leakage dataset splits.",
      "Review student Jupyter notebooks and grade final model evaluation reports.",
    ],
    highlightNotes: [
      "Common fixes: batch-size tuning, mixed precision (fp16), and pinned DataLoader workers.",
      "Enforces strict train/test partitioning before scaling or sequence windowing.",
      "Checks loss convergence curves, confusion matrices, and reproducible random seeds.",
    ],
    allocations: [
      { label: "Live GPU Debugging", pct: 50, tone: "yellow" },
      { label: "Lab Demos & Code", pct: 30, tone: "blue" },
      { label: "Notebook Grading", pct: 20, tone: "green" },
    ],
    tags: ["NVIDIA DGX A100", "PyTorch", "CUDA", "GAN / CNN"],
    artifactTitle: "DGX A100 Lab Node Monitor",
    artifactSubtitle: "interactive GPU session & practicum module inspector",
    proofs: [
      {
        label: "DGX Assistant Certificate",
        to: "/certifications/asisten-praktikum-dgx-universitas-gunadarma-2026",
      },
      {
        label: "BBCA LSTM Forecasting",
        to: "/projects/lstm-bbca-stock-prediction",
      },
    ],
    photos: [],
  },
  {
    id: "data-entry-pegadaian",
    index: "02",
    title: "Data Entry Agent",
    shortTitle: "PT Pegadaian",
    company: "PT Pegadaian",
    location: "Jakarta, Indonesia",
    period: "Aug 2025 - Present",
    durationLabel: "Current",
    isCurrent: true,
    type: "Part-Time",
    iconKey: "data",
    logo: pegadaianLogo,
    tone: "green",
    summary:
      "Verifies and commits daily customer record batches inside internal branch database systems.",
    highlights: [
      "Cross-check identity, contract numbers, and nominal values against physical/scanned source sheets.",
      "Flag duplicate customer entries, broken date formats, and missing fields before batch commit.",
      "Compile weekly entry throughput and error-rate logs for branch operations.",
    ],
    highlightNotes: [
      "Zero-tolerance matching on NIK, contract reference codes, and nominal transaction totals.",
      "Pre-commit audit isolates malformed rows before reaching production tables.",
      "Tracks daily batch volume and correction counts for branch sign-off.",
    ],
    allocations: [
      { label: "Record Entry", pct: 55, tone: "green" },
      { label: "Cross-Verification", pct: 30, tone: "blue" },
      { label: "Batch Logs", pct: 15, tone: "yellow" },
    ],
    tags: ["Data Validation", "Database Ops", "QA Checks", "Reporting"],
    artifactTitle: "Record Validation Gate",
    artifactSubtitle: "click a sample record to inspect pre-commit checks",
    proofs: [],
    photos: [],
  },
  {
    id: "mpk-commission-vi",
    index: "03",
    title: "Coordinator, Commission VI MPK",
    shortTitle: "MPK SMAN 5",
    company: "SMA Negeri 5 Jakarta",
    location: "Jakarta, Indonesia",
    period: "Aug 2020 - Sep 2022",
    durationLabel: "2 yrs",
    isCurrent: false,
    type: "Student Leadership",
    iconKey: "leadership",
    logo: sman5Logo,
    tone: "blue",
    summary:
      "Audited OSIS work programs and accountability reports (LPJ) across Communication, ICT, and Entrepreneurship divisions.",
    highlights: [
      "Reviewed 15+ event proposals and post-event accountability reports (LPJ) across 3 divisions.",
      "Built standardized scoring rubrics and LPJ submission templates to cut revision rounds.",
      "Led joint evaluation meetings between student council officers and faculty advisors.",
    ],
    highlightNotes: [
      "Verified budget receipts, attendance logs, and milestone completion after each event.",
      "Unified formatting and checklist items across Communication, ICT, and Entrepreneurship.",
      "Presented term audit summaries directly to school student-affairs advisors.",
    ],
    allocations: [
      { label: "LPJ & Budget Audit", pct: 45, tone: "blue" },
      { label: "Division Reviews", pct: 35, tone: "pink" },
      { label: "Template Standardization", pct: 20, tone: "yellow" },
    ],
    tags: ["LPJ Audit", "ICT & Comms", "15+ Events", "Rubric Design"],
    artifactTitle: "3-Division Oversight Board",
    artifactSubtitle: "click a division to inspect audited program scope",
    proofs: [],
    photos: [],
  },
];
