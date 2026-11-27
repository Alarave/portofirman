import bookImage from "@/assets/projects/book-recommendation.webp";
import BBCA from "@/assets/projects/bbca_prediction_comparison.webp";
import aiRecruiterImage from "@/assets/projects/ai-assisten.webp";
import posyanduImage from "@/assets/projects/posyandu.webp";
import acaImage from "@/assets/projects/aca-advisor.webp";
import vehicleCO2Image from "@/assets/projects/vehicle_co2_parity_plot.webp";
import desiwemImage from "@/assets/projects/desiwem-mading.webp";

export interface ProjectSummaryMetric {
  label: string;
  value: string;
  color: string;
}

export interface ProjectSummaryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  metrics: ProjectSummaryMetric[];
  thumbnail: string;
  chartType: "inventory" | "sentiment" | "financial" | null;
}

export const projectsSummary: ProjectSummaryItem[] = [
  {
    id: "desiwem-mading",
    title: "DeSiWeM — Digital School Information & Wall Magazine",
    description:
      "Platform mading digital modern berbasis Laravel 11 dengan antarmuka editorial Lexington Carbon, visualisasi analitik publikasi Chart.js, dan sidebar admin beranimasi WhatsApp Web.",
    category: "Full Stack Development",
    technologies: ["Laravel 11", "PHP 8.2", "Bootstrap 5.3", "Chart.js", "SQLite / MySQL"],
    metrics: [
      { label: "Framework", value: "Laravel 11", color: "text-primary" },
      { label: "UI Design", value: "Lexington Carbon", color: "text-palette-primary" },
      { label: "Visualisasi", value: "Interactive Chart.js", color: "text-palette-dark" },
    ],
    thumbnail: desiwemImage,
    chartType: null,
  },
  {
    id: "aca-advisor-expert-system",
    title: "ACA Advisor — Sistem Pakar Akuntansi EMKM",
    description:
      "Sistem pakar akuntansi berbasis mesin inferensi Backward Chaining untuk memandu UMKM dalam penentuan debit-kredit dan klasifikasi jurnal memorial patuh SAK EMKM.",
    category: "Full Stack Development",
    technologies: ["Node.js", "Express.js", "React 18", "Vite", "SQLite3", "Backward Chaining"],
    metrics: [
      { label: "Standar Akuntansi", value: "SAK EMKM IAI", color: "text-primary" },
      { label: "Keseimbangan Jurnal", value: "100% Balanced", color: "text-palette-primary" },
      { label: "Respon Inferensi", value: "< 150 ms", color: "text-palette-dark" },
    ],
    thumbnail: acaImage,
    chartType: null,
  },
  {
    id: "posyandu-kenanga-system",
    title: "Sistem Rekam Medis & Monitoring Tumbuh Kembang Balita",
    description:
      "Aplikasi rekam medis posyandu berbasis web untuk pemantauan tumbuh kembang balita dengan kalkulasi 4 indeks antropometri standar WHO 2006 / Permenkes.",
    category: "Full Stack Development",
    technologies: ["Laravel 12", "Livewire 3 (Volt & Flux)", "PHP 8.2", "Tailwind CSS", "MySQL 8"],
    metrics: [
      { label: "Standard", value: "WHO 2006 LMS", color: "text-primary" },
      { label: "Antropometri", value: "4 Indeks Gizi", color: "text-palette-primary" },
      { label: "Pelaporan", value: "Instant PDF/XLSX", color: "text-palette-dark" },
    ],
    thumbnail: posyanduImage,
    chartType: null,
  },
  {
    id: "ai-recruiter-dashboard",
    title: "AI Recruiter Dashboard (Advanced RAG)",
    description:
      "Sistem rekrutmen berbasis AI dengan kemampuan RAG (Retrieval-Augmented Generation) untuk pencocokan kandidat otomatis.",
    category: "Data Science",
    technologies: ["Python", "LangChain", "OpenAI", "FAISS", "React", "PostgreSQL"],
    metrics: [
      { label: "Processing Speed", value: "2s/Resume", color: "text-primary" },
      { label: "Match Accuracy", value: "92%", color: "text-palette-primary" },
      { label: "Vector DB", value: "FAISS", color: "text-palette-dark" },
    ],
    thumbnail: aiRecruiterImage,
    chartType: "sentiment",
  },
  {
    id: "book-recommendation-system",
    title: "Book Recommendation System (Akurasi Cosine 94%)",
    description:
      "Sistem rekomendasi buku menggunakan Content-Based Filtering dan Collaborative Filtering untuk personalisasi bacaan.",
    category: "Data Science",
    technologies: ["Python", "Pandas", "Scikit-learn", "Flask", "Cosine Similarity"],
    metrics: [
      { label: "Accuracy", value: "94%", color: "text-primary" },
      { label: "Dataset Size", value: "50k Books", color: "text-palette-primary" },
      { label: "Model", value: "Cosine Sim", color: "text-palette-dark" },
    ],
    thumbnail: bookImage,
    chartType: null,
  },
  {
    id: "vehicle-co2-emission-prediction",
    title: "Prediksi Emisi CO₂ Kendaraan & Rekomendasi Eco-Vehicle (R² 0.9975)",
    description:
      "Sistem machine learning prediktif emisi CO₂ tailpipe berbasis framework CRISP-DM dengan multi-arsitektur (Random Forest, CatBoost Optuna, FT-Transformer PyTorch, TabNet) dan sistem rekomendasi kendaraan rendah emisi.",
    category: "Data Science",
    technologies: ["Python", "PyTorch", "CatBoost", "Scikit-Learn", "Optuna"],
    metrics: [
      { label: "R-Squared", value: "0.9975", color: "text-primary" },
      { label: "RMSE", value: "2.88 g/km", color: "text-palette-primary" },
      { label: "MAPE", value: "0.55%", color: "text-palette-dark" },
    ],
    thumbnail: vehicleCO2Image,
    chartType: null,
  },
  {
    id: "lstm-bbca-stock-prediction",
    title: "Prediksi Saham BBCA dengan Stacked LSTM (MAPE 2.67%)",
    description:
      "Memprediksi harga saham Bank Central Asia (BBCA) menggunakan deep learning Stacked LSTM dan 7 indikator teknikal dengan protokol Zero Data Leakage.",
    category: "Data Science",
    technologies: ["Python", "TensorFlow", "Keras", "Stacked LSTM", "Scikit-Learn"],
    metrics: [
      { label: "MAPE", value: "2.67%", color: "text-primary" },
      { label: "R-Squared", value: "0.7010", color: "text-palette-primary" },
      { label: "Directional Acc", value: "44.73%", color: "text-palette-dark" },
    ],
    thumbnail: BBCA,
    chartType: null,
  },
];
