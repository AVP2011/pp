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
      "Ward-wise Pollution Action Dashboard designed for governance use cases, transforming official AQI data into localized risk insights and actionable mitigation recommendations for citizens and municipal authorities, with geospatial mapping and trend-based alert generation.",
    tech: [
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "PostGIS",
      "REST APIs",
      "Geospatial Mapping (Leaflet/Mapbox)",
      "Government AQI APIs (CPCB/DPCC)"
    ],
    github: "https://github.com/GRINDWUS/VayuVastra",
    featured: true,
  },
  {
  title: "CareBridge AI",
  description:
    "Agentic AI system for insurance claim analysis with multi-pass reasoning, clause extraction, and regulatory RAG. Detects rejection causes, evaluates policy alignment, and generates explainable risk insights.",
  tech: [
    "Next.js",
    "TypeScript",
    "TailwindCSS",
    "FastAPI",
    "Python",
    "MedGemma",
    "FAISS",
    "RAG",
    "OCR",
    "NLP",
    "Machine Learning"
  ],
  github: "https://github.com/AVP2011/CareBridge_AI",
  featured: true,
  },
  {
    title: "ScholarSync",
    description:
      "Full-stack trust analysis system with a built-in ML scoring engine. Trained a Random Forest classifier (scikit-learn) on 10+ URL and textual features — domain age, SSL validity, WHOIS metadata, spam keyword density — to classify opportunity links as legitimate or fraudulent. FastAPI backend returns explainable trust scores, confidence levels, and risk factor breakdowns. Integrated with a Next.js frontend.",
    tech: ["Next.js", "TypeScript", "TailwindCSS", "FastAPI", "Python", "PostgreSQL", "REST APIs", "Machine Learning", "scikit-learn", "Random Forest", "Python ML"],
    github: "https://github.com/AVP2011/scholarsync",
    featured: true,
  },
  {
    title: "BrokaZero",
    description:
      "Personal finance tracker with interactive dashboards and category-based expense insights. Built with a React frontend, FastAPI backend, PostgreSQL for persistent storage, and containerised with Docker for consistent deployment.",
    tech: ["React", "FastAPI", "PostgreSQL", "Docker"],
    github: "https://github.com/AVP2011/BrokaZero",
    featured: true,
  },
  {
    title: "Shree Insulations",
    featured: true,
    status: "Ongoing",
    description:
      "Real-world client business website currently under development. Building a modern, responsive frontend and a scalable backend with secure authentication and well-structured REST APIs.",
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Spring Boot",
      "REST APIs",
      "JWT",
      "PostgreSQL",
      "Flyway",
    ],
  },
  {
    title: "TalentHub",
    description:
      "Job and course discovery platform featuring filtering, profile management, and secure authentication.",
    tech: ["React", "TypeScript", "TailwindCSS", "Supabase", "REST APIs", "JS", "Tailwind CSS"],
    github: "https://github.com/Aryan201105/talent-path-connect-hub",
    featured: true,
  },
  {
    title: "InternArea",
    description:
      "Internship browsing platform inspired by Internshala with a responsive UI.",
    tech: ["HTML", "CSS", "JavaScript", "Mern Stack", "MongoDB", "Firebase Auth"],
    github: "https://github.com/AVP2011/Internshala_C",
    featured: true,
  },
  {
    title: "CHUB",
    description:
      "Content recommendation and management platform for digital creators.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/AVP2011/CHUB",
  },
  {
    title: "Face Detector",
    description:
      "Real-time face detection application using OpenCV.",
    tech: ["Python", "OpenCV"],
    github: "https://github.com/AVP2011/-live-face-detection",
  },
];
