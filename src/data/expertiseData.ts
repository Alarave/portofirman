import type { IllustrationVariant } from "@/components/ui/ExpertiseIllustration";

export interface ExpertiseProofLink {
  label: string;
  projectId: string;
}

export interface ExpertiseTrack {
  index: string;
  variant: IllustrationVariant;
  role: string;
  summary: string;
  highlightLabel: string;
  highlightTone: "blue" | "yellow" | "green";
  deliverables: string;
  stack: string;
  tiltClass: string;
  proofs: ExpertiseProofLink[];
}

export const expertiseTracks: ExpertiseTrack[] = [
  {
    index: "01",
    variant: "analysis",
    role: "System Analyst",
    summary:
      "Turns business workflows into formal specs and normalized schemas before code starts.",
    highlightLabel: "SRS/PRD · BPMN 2.0 · 3NF ERD",
    highlightTone: "blue",
    deliverables:
      "Context DFDs, acceptance rules, WHO Anthro & SAK EMKM logic",
    stack: "Jira, Figma, Draw.io, SAP S/4HANA",
    tiltClass: "lg:-rotate-[0.9deg]",
    proofs: [
      { label: "ACA Advisor", projectId: "aca-advisor-expert-system" },
      { label: "Posyandu Kenanga", projectId: "posyandu-kenanga-system" },
    ],
  },
  {
    index: "02",
    variant: "data-ai",
    role: "Data Science & AI Engineer",
    summary:
      "Builds time-series forecasting and tabular ML models evaluated on out-of-sample test sets.",
    highlightLabel: "LSTM Forecasting · Tabular ML",
    highlightTone: "yellow",
    deliverables:
      "Forecasting notebooks, Diebold-Mariano tests, Z\u2011score engine",
    stack: "Python, PyTorch, TensorFlow, Scikit-Learn",
    tiltClass: "lg:rotate-[0.7deg]",
    proofs: [
      { label: "BBCA LSTM", projectId: "lstm-bbca-stock-prediction" },
      { label: "CO2 Prediction", projectId: "vehicle-co2-emission-prediction" },
    ],
  },
  {
    index: "03",
    variant: "software",
    role: "Software Engineer",
    summary:
      "Builds web apps and admin dashboards with role-based login, SQL databases, and report exports.",
    highlightLabel: "Laravel & React · Role Auth & PDF/XLSX",
    highlightTone: "green",
    deliverables:
      "Admin panels, REST APIs, automated PDF & Excel exports",
    stack: "Laravel 11, React 18, TypeScript, PostgreSQL",
    tiltClass: "lg:-rotate-[0.6deg]",
    proofs: [
      { label: "DeSiWeM", projectId: "desiwem-mading" },
      { label: "AI Recruiter", projectId: "ai-recruiter-dashboard" },
    ],
  },
];
