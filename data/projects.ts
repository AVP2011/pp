export type Project = {
  title: string;
  description: string;
  tech: string[];
  status?: string;
  github?: string;
  live?: string;
  featured?: boolean;
  video?: string;
  yt?: string;
};

export const projects: Project[] = [
  {
    title: "CareBridge AI",
    description:
      "Healthcare Policy Intelligence Platform combining OCR, semantic retrieval, structured policy parsing, and LLM-based interpretation. Engineered deterministic validation workflows integrating rule-based checks with LLM outputs for insurance policy adjudication.",
    tech: [
      "FastAPI",
      "Next.js",
      "PyTorch",
      "Hugging Face",
      "FAISS",
      "PostgreSQL",
      "Docker",
      "Tesseract OCR",
    ],
    github: "https://github.com/AVP2011/CareBridge_AI",
    featured: true,
    video: "public/videos/Carebridge1.mp4",
  },
  {
    title: "AstraGuard",

    description:
      "AstraGuard is an aerospace-grade reliability and prognostic platform designed for early screening and degradation forecasting during semiconductor qualification and burn-in testing (MIL-STD-883 Method 1015, AEC-Q100).Conventional qualification and burn-in procedures can require extended thermal stress testing depending on applicable device and qualification requirements. This consumes significant electrical energy, chamber time, and ATE operator bandwidth.",

    tech: [
      "FastAPI",
      "Next.js",
      "XGBoost",
      "SHAP",
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Docker",
    ],

    github: "https://github.com/GRINDWUS/Anomaly-Detection",

    featured: true,

    video: "https://youtu.be/Kl_Y-fBajA8?si=KSHPD2UlzdgcAMrI",
    yt: "https://youtu.be/Kl_Y-fBajA8?si=KSHPD2UlzdgcAMrI"
  },
  {
    title: "VayuVastra",
    description:
      "Geo-spatial governance dashboard processing real-time environmental data from CPCB/DPCC sensors. Implemented PostGIS spatial indexing and rule-based escalation workflows within FastAPI backend for municipal risk intelligence.",
    tech: [
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "Next.js",
      "Python",
      "Geospatial AI",
      "Leaflet",
    ],
    github: "https://github.com/GRINDWUS/VayuVastra",
    featured: true,
    video: "public/videos/Vayuvastra1.mp4",
  },
  {
    title: "ScholarSync",
    description:
      "Backend verification workflow evaluating scholarship opportunities using trust scoring and fraud-indicator analysis. Trained Random Forest classifiers on domain metadata and exposed explainable REST APIs via FastAPI.",
    tech: ["Scikit-learn", "Python", "FastAPI", "Random Forest", "Next.js", "MLOps"],
    github: "https://github.com/AVP2011/scholarsync",
    featured: true,
    video: "https://youtu.be/paF9YH32e_Y?feature=shared"
  },
  {
    title: "BrokaZero",
    description:
      "Zero-brokerage trading simulation and financial portfolio platform (5paisa-style fintech app). Built an async FastAPI backend handling concurrent portfolio management, trade ledger logging, and real-time market data REST endpoints.",
    tech: ["FastAPI", "React.js", "PostgreSQL", "Docker", "JWT", "REST API"],
    github: "https://github.com/AVP2011/BrokaZero",
    featured: true,
  },
  {
    title: "Shreeinsul",
    featured: true,
    status: "Ongoing",
    description:
      "Enterprise B2B manufacturing and inventory management portal. Engineered a Spring Boot REST backend with Next.js frontend, JWT role-based access control, PostgreSQL relational schemas, and inventory tracking endpoints.",
    tech: [
      "Spring Boot",
      "Next.js",
      "PostgreSQL",
      "Java",
      "JWT",
      "RESTful Design",
    ],
    github: "https://github.com/AVP2011/Shreeinsul10",
  },
  {
    title: "TalentHub",
    description:
      "Serverless job discovery platform with Supabase backend. Engineered PostgreSQL row-level security for multi-tenant isolation, real-time profile sync via Realtime subscriptions, and complex relational queries for job matching.",
    tech: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "TailwindCSS"],
    github: "https://github.com/Aryan201105/talent-path-connect-hub",
    featured: true,
  }
];

