export type Project = {
  title: string;
  description: string;
  tech: string[];
  status?: string;
  github?: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "VayuVastra",
    description:
      "Geo-spatial governance dashboard processing real-time air quality data from CPCB/DPCC sensors. Built PostGIS-backed anomaly detection pipeline with FastAPI, geospatial indexing, and rule-based escalation for municipal risk intelligence.",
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
  },
  {
    title: "CareBridge AI",
    description:
      "Agentic system for automated insurance claim adjudication. Orchestrated a RAG pipeline using FAISS and MedGemma to validate multi-page medical claims against IRDAI compliance standards.",
    tech: [
      "Agentic RAG",
      "Python",
      "MedGemma",
      "FAISS",
      "FastAPI",
      "Tesseract OCR",
    ],
    github: "https://github.com/AVP2011/CareBridge_AI",
    featured: true,
  },
  {
    title: "ScholarSync",
    description:
      "ML-based fraud detection for job simulation platforms. Trained Random Forest classifier on domain metadata (SSL cert age, entropy, historical patterns). Exposed feature importance via FastAPI REST endpoints for explainability.",
    tech: ["Scikit-learn", "Python", "FastAPI", "Random Forest", "Next.js", "MLOps"],
    github: "https://github.com/AVP2011/scholarsync",
    featured: true,
  },
  {
    title: "BrokaZero",
    description:
      "Async FastAPI backend for expense categorization and financial tracking. Engineered concurrent request handling with async/await patterns, Docker containerization, PostgreSQL persistence, and REST API design for real-time data operations.",
    tech: ["FastAPI", "React", "PostgreSQL", "Docker", "REST API"],
    github: "https://github.com/AVP2011/BrokaZero",
    featured: true,
  },
  {
    title: "Shree Insulations",
    featured: true,
    status: "Ongoing",
    description:
      "B2B manufacturing portal orchestrating Spring Boot backend with Next.js frontend. Engineered JWT-based role-based access control, PostgreSQL relational schema for inventory tracking, and RESTful endpoints for order management and production workflows.",
    tech: [
      "Spring Boot",
      "Next.js",
      "PostgreSQL",
      "Java",
      "JWT",
      "RESTful Design",
    ],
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

