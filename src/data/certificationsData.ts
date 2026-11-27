import sertif1 from "@/assets/sertif/Sertif1.png";
import sertif2 from "@/assets/sertif/Sertif2.png";
import sertif3 from "@/assets/sertif/Sertif3.jpg";
import sertif4 from "@/assets/sertif/Sertif4.jpg";
import sertif5 from "@/assets/sertif/Sertif5.jpg";
import sertif6 from "@/assets/sertif/Sertif6.png";
import sertif7 from "@/assets/sertif/Sertif7.png";
import sertif8 from "@/assets/sertif/sertif8.PNG";
import sertif9 from "@/assets/sertif/sertif9.png";
import sertif10 from "@/assets/sertif/sertif10.png";
import sertif11 from "@/assets/sertif/sertif11.jpg";
import sertif12 from "@/assets/sertif/sertif12.jpg";
import sertif13 from "@/assets/sertif/sertif13.jpg";
import sertif14 from "@/assets/sertif/sertif14.webp";
import sertif15 from "@/assets/sertif/sertif15.webp";
import sertif16 from "@/assets/sertif/sertif16.webp";
import sertif17 from "@/assets/sertif/sertif17.webp";
import sertif18 from "@/assets/sertif/sertif18.webp";
import sertif19 from "@/assets/sertif/sertif19.webp";
import sertif20 from "@/assets/sertif/sertif20.webp";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  icon: string;
  isImage: boolean;
  description: string;
  skills: string[];
  credentialId?: string;
  credentialUrl?: string;
}

export const certificationsData: CertificationItem[] = [
  {
    id: "fgd-pdrb-jawa-xai-2026",
    title: "FGD Team Project: Prediksi Pertumbuhan Ekonomi Pulau Jawa Menggunakan Model Standalone, Hibrida, dan Explainable AI (XAI)",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif20,
    isImage: true,
    description: "Sertifikat peserta (No. 010.13/HPC/UG/XI/2026, 21 November 2026, 180 menit) pada kegiatan Forum Group Discussion: Team Project MK Praktikum Unggulan (Praktikum DGX). Membahas prediksi pertumbuhan ekonomi (PDRB) Pulau Jawa menggunakan model ekonometrika (ARIMA, VAR), machine learning (ANN, Random Forest, XGBoost), model hibrida dengan baseline Naive Random Walk, evaluasi multi-metrik (RMSE, MAPE, Theil's U, Diebold-Mariano Test, Directional Accuracy), dan SHAP.",
    skills: ["Time Series", "XGBoost", "Random Forest", "SHAP", "Diebold-Mariano", "CRISP-DM"],
  },
  {
    id: "fgd-deteksi-cacat-sekrup-efficientad-anomalydino-2026",
    title: "FGD Team Project: Deteksi dan Lokalisasi Cacat Visual Komponen Sekrup Menggunakan EfficientAD dan AnomalyDINO",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif19,
    isImage: true,
    description: "Sertifikat peserta (No. 010.11/HPC/UG/XI/2026, 14 November 2026, 180 menit) pada kegiatan Forum Group Discussion: Team Project MK Praktikum Unggulan (Praktikum DGX). Menerapkan metode anomaly detection menggunakan EfficientAD dan AnomalyDINO untuk deteksi serta lokalisasi cacat komponen sekrup dengan metrik AUROC, F1-Score, dan Pixel-Level Mean IoU.",
    skills: ["Anomaly Detection", "Computer Vision", "EfficientAD", "AnomalyDINO", "Mean IoU", "CRISP-DM"],
  },
  {
    id: "fgd-mentor-deteksi-sawit-faster-rcnn-yolov11-2026",
    title: "FGD Team Project (Mentor): Evaluasi Faster R-CNN dan YOLOv11 pada Deteksi Kematangan Buah Sawit",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif18,
    isImage: true,
    description: "Sertifikat sebagai Mentor (No. 010.6/HPC/UG/X/2026, 31 Oktober 2026, 180 menit) pada kegiatan Forum Group Discussion: Team Project MK Praktikum Unggulan (Praktikum DGX). Membimbing studi komparatif arsitektur two-stage (Faster R-CNN) dan one-stage (YOLOv11) untuk deteksi kematangan buah sawit dengan metrik Precision, Recall, IoU, AP, mAP50, dan mAP50-95.",
    skills: ["Mentoring", "Object Detection", "YOLOv11", "Faster R-CNN", "Computer Vision", "mAP"],
  },
  {
    id: "fgd-absa-xlm-roberta-llama-yogyakarta-2026",
    title: "FGD Team Project: Analisis Komparatif XLM-RoBERTa dan LLaMA untuk Aspect-Based Sentiment Analysis Ulasan Wisata Yogyakarta",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif17,
    isImage: true,
    description: "Sertifikat peserta (No. 010.5/HPC/UG/X/2026, 24 Oktober 2026, 180 menit) pada kegiatan Forum Group Discussion: Team Project MK Praktikum Unggulan (Praktikum DGX). Membandingkan XLM-RoBERTa dengan LoRA dan LLaMA menggunakan few-shot prompting untuk Aspect-Based Sentiment Analysis (ABSA) ulasan wisata sejarah Yogyakarta dengan metrik Accuracy, Macro F1-Score, Precision, dan Recall.",
    skills: ["NLP", "ABSA", "XLM-RoBERTa", "LoRA", "LLaMA", "CRISP-DM"],
  },
  {
    id: "usb-2026-juara-3-implementasi-penambangan-data",
    title: "Juara 3 Implementasi Penambangan Data (USB 2026)",
    issuer: "Universitas Gunadarma · FIKTI · USB 2026",
    year: "2026",
    icon: sertif14,
    isImage: true,
    description: "Sertifikat penghargaan Juara Tiga sebagai anggota tim chipmunk sigma dalam kategori Implementasi Penambangan Data pada ajang Unlimited Software Building (USB) 2026 bertema Ekosistem Digital Cerdas untuk Masa Depan Indonesia yang Inklusif dan Berkelanjutan, diselenggarakan oleh Fakultas Ilmu Komputer dan Teknologi Informasi (FIKTI) Universitas Gunadarma.",
    skills: ["Data Mining", "Machine Learning", "Python", "Data Analysis", "Model Evaluation"],
  },
  {
    id: "usb-2026-peserta-implementasi-penambangan-data",
    title: "Peserta Implementasi Penambangan Data (USB 2026)",
    issuer: "Universitas Gunadarma · FIKTI · USB 2026",
    year: "2026",
    icon: sertif15,
    isImage: true,
    description: "Sertifikat partisipasi sebagai peserta dalam kategori lomba Implementasi Penambangan Data pada penyelenggaraan Unlimited Software Building (USB) 2026 bertema Ekosistem Digital Cerdas untuk Masa Depan Indonesia yang Inklusif dan Berkelanjutan di Fakultas Ilmu Komputer dan Teknologi Informasi (FIKTI) Universitas Gunadarma.",
    skills: ["Data Mining", "Data Preprocessing", "Machine Learning", "Python"],
  },
  {
    id: "usb-2026-peserta-pengembangan-perangkat-lunak",
    title: "Peserta Pengembangan Perangkat Lunak (USB 2026)",
    issuer: "Universitas Gunadarma · FIKTI · USB 2026",
    year: "2026",
    icon: sertif16,
    isImage: true,
    description: "Sertifikat partisipasi sebagai peserta dalam kategori lomba Pengembangan Perangkat Lunak pada penyelenggaraan Unlimited Software Building (USB) 2026 bertema Ekosistem Digital Cerdas untuk Masa Depan Indonesia yang Inklusif dan Berkelanjutan di Fakultas Ilmu Komputer dan Teknologi Informasi (FIKTI) Universitas Gunadarma.",
    skills: ["Software Engineering", "Full Stack Development", "System Design", "UI/UX"],
  },
  {
    id: "dicoding-belajar-dasar-data-science",
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding Indonesia",
    year: "2026",
    icon: sertif10,
    isImage: true,
    description: "Sertifikat kompetensi kelulusan kelas Belajar Dasar Data Science yang diselenggarakan oleh Dicoding Academy. Kurikulum mencakup pemahaman fundamental siklus data science, eksplorasi & pembersihan data, statistik deskriptif, dan pengenalan machine learning modeling.",
    skills: ["Data Science", "Data Exploration", "Data Cleaning", "Descriptive Statistics", "Machine Learning"],
    credentialId: "EYX4O7E7WXDL",
    credentialUrl: "https://www.dicoding.com/certificates/EYX4O7E7WXDL",
  },
  {
    id: "udemy-machine-learning-python-data-science",
    title: "Machine Learning & Python Data Science for Business and AI",
    issuer: "Udemy · Brighter Futures Hub",
    year: "2026",
    icon: sertif12,
    isImage: true,
    description: "Sertifikat penyelesaian pelatihan komprehensif Machine Learning & Python Data Science for Business and AI di platform Udemy. Mempelajari implementasi algoritma machine learning, pemrosesan data dengan Python, serta aplikasi praktis AI untuk pemecahan masalah bisnis.",
    skills: ["Machine Learning", "Python", "Data Science", "Artificial Intelligence", "Business Analytics", "Model Evaluation"],
    credentialId: "UC-ae409f82-85db-445c-a0dd-e65ad26b0d25",
    credentialUrl: "https://www.udemy.com/certificate/UC-ae409f82-85db-445c-a0dd-e65ad26b0d25/",
  },
  {
    id: "seminar-kebanksentralan-bi-gunadarma",
    title: "Seminar Kebanksentralan",
    issuer: "Bank Indonesia & Universitas Gunadarma",
    year: "2026",
    icon: sertif11,
    isImage: true,
    description: "Sertifikat Penghargaan sebagai Peserta dalam kegiatan Seminar Kebanksentralan yang diselenggarakan atas kerjasama antara Bank Indonesia dan Universitas Gunadarma, bertempat di Auditorium Kampus F8 Universitas Gunadarma Depok pada 20 Juni 2026.",
    skills: ["Kebanksentralan", "Kebijakan Moneter", "Sistem Pembayaran", "Stabilitas Sistem Keuangan", "Makroekonomi"],
  },
  {
    id: "udemy-project-management-agile-scrum-pmp",
    title: "Project Management Methodologies: Agile, Scrum, and PMP",
    issuer: "Udemy · MTF Institute",
    year: "2025",
    icon: sertif13,
    isImage: true,
    description: "Sertifikat kelulusan kursus Project Management Methodologies: Agile, Scrum, and PMP di platform Udemy. Menguasai framework manajemen proyek modern termasuk Agile methodology, Scrum sprint planning, dan standar Project Management Professional (PMP).",
    skills: ["Project Management", "Agile", "Scrum", "Sprint Planning", "PMP Framework"],
    credentialId: "UC-8373100e-b253-487f-b608-e8a2b7a12753",
    credentialUrl: "https://www.udemy.com/certificate/UC-8373100e-b253-487f-b608-e8a2b7a12753/",
  },
  {
    id: "dicoding-introduction-financial-literacy",
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia · DBS Foundation",
    year: "2026",
    icon: sertif9,
    isImage: true,
    description: "Sertifikat kompetensi kelulusan kelas Introduction to Financial Literacy yang diselenggarakan oleh Dicoding Academy dalam program Coding Camp 2026 powered by DBS Foundation. Membekali pemahaman komprehensif mengenai pengelolaan keuangan pribadi (personal finance), navigasi masa depan finansial, strategi investasi, dan manajemen pinjaman bijak (loan management).",
    skills: ["Financial Literacy", "Personal Finance", "Investment Planning", "Smart Borrowing", "Financial Analysis"],
    credentialId: "1OP87L82VZQK",
    credentialUrl: "https://www.dicoding.com/certificates/1OP87L82VZQK",
  },
  {
    id: "fgd-team-project-ovarium",
    title: "FGD Team Project: Perbandingan Kinerja Model ResNet dan VGG16 untuk Klasifikasi Penyakit Ovarium",
    issuer: "Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif5,
    isImage: true,
    description: "A collaborative team project focusing on comparing the performance of ResNet and VGG16 models using Gray Level Co-occurrence Matrix (GLCM) feature extraction for classifying ovarian diseases in medical images.",
    skills: ["Deep Learning", "ResNet", "VGG16", "Medical Imaging", "GLCM", "Python"],
  },
  {
    id: "iarc-ai-research-collaboration",
    title: "Kick off the AI Research Collaboration Network Initiative and Launch of IARC Research Network Secretariat",
    issuer: "Universitas Gunadarma · IARC",
    year: "2024",
    icon: sertif3,
    isImage: true,
    description: "Participation in the launch of the AI Research Collaboration Network Initiative and the IARC Research Network Secretariat, focusing on fostering collaborative research in Artificial Intelligence.",
    skills: ["AI Research", "Collaboration Network", "Research Initiative"],
  },
  {
    id: "big-data-healthcare-seminar",
    title: "Seminar Peran Strategis Big Data Dalam Mewujudkan Asta Cita Di Sektor Kesehatan",
    issuer: "Universitas Gunadarma · Kementerian Kesehatan · UNICEF",
    year: "2024",
    icon: sertif1,
    isImage: true,
    description: "Seminar tentang peran strategis Big Data dalam mewujudkan Asta Cita di sektor kesehatan dan pengembangan kerjasama antara Universitas Gunadarma, Kementerian Kesehatan, dan UNICEF. Membahas implementasi data analytics dalam sistem kesehatan nasional.",
    skills: ["Big Data", "Healthcare Analytics", "Data Strategy", "Public Health", "Data Governance"],
  },
  {
    id: "data-analysis-analytics",
    title: "Master in Data Analysis and Analytics",
    issuer: "Udemy",
    year: "2024",
    icon: sertif2,
    isImage: true,
    description: "In-depth certification focused on data analysis techniques, statistical methods, and analytics tools. Covers data visualization, exploratory data analysis, and deriving actionable insights from complex datasets.",
    skills: ["Data Analysis", "Statistics", "Data Visualization", "Excel", "SQL", "Power BI"],
  },
  {
    id: "gdsc-info-session",
    title: "Certificate of Attendance: Info Session From Organization to Team: Introducing GDSC and Our Team",
    issuer: "Google Developer Student Clubs Universitas Gunadarma",
    year: "2023",
    icon: sertif4,
    isImage: true,
    description: "Attendance at the GDSC Info Session, introducing the organization's goals, team structure, and upcoming initiatives for the 2023/2024 period.",
    skills: ["GDSC", "Community Engagement", "Team Introduction"],
  },
  {
    id: "bank-transaction-fraud-detection",
    title: "FGD Team Project: Comparative Analysis of CatBoost, FT-Transformer, and TabPFN for Bank Transaction Fraud Detection",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif6,
    isImage: true,
    description: "A comparative analysis focusing on the performance of CatBoost, FT-Transformer, and TabPFN models for detecting fraudulent bank transactions. This project utilizes the CRISP-DM methodology and hands-on implementation for tabular data analysis.",
    skills: ["Machine Learning", "CatBoost", "FT-Transformer", "TabPFN", "Fraud Detection", "CRISP-DM"],
  },
  {
    id: "driver-drowsiness-detection",
    title: "FGD Team Project: Implementasi Model Deteksi Kantuk dan Distraksi Pengemudi secara Real-Time menggunakan MediaPipe dan MobilenetV3",
    issuer: "HPC Universitas Gunadarma · UG-AI-CoE",
    year: "2026",
    icon: sertif7,
    isImage: true,
    description: "A real-time driver drowsiness and distraction detection system implemented using MediaPipe Face Mesh for facial landmark extraction and MobileNetV3 for classification. The project focuses on improving road safety through computer vision.",
    skills: ["Computer Vision", "MediaPipe", "MobileNetV3", "Drowsiness Detection", "Real-Time AI", "Python"],
  },
  {
    id: "asisten-praktikum-dgx-universitas-gunadarma-2026",
    title: "Sertifikat Asisten Praktikum Mata Kuliah Unggulan (Praktikum DGX)",
    issuer: "Universitas Gunadarma",
    year: "2026",
    icon: sertif8,
    isImage: true,
    description: "Sertifikat sebagai Asisten dalam Praktikum Mata Kuliah Unggulan (Praktikum DGX) menggunakan Supercomputer NVIDIA DGX A100 yang diselenggarakan oleh Universitas Gunadarma selama Semester Genap ATA 2025/2026.",
    skills: ["NVIDIA DGX A100", "High Performance Computing (HPC)", "Artificial Intelligence", "Machine Learning", "Praktikum", "Asistensi", "Supercomputing"],
  },
];
