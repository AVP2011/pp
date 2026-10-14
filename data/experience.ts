export type ExperienceItem = {
  role: string;
  company: string;
  duration: string;
  description: string;
  type?: "job" | "hackathon" | "simulation";
};

export const experience: ExperienceItem[] = [
  {
    role: "Hack4Delhi 2026 Finalist",
    company: "NSUT and Delhi Government",
    duration: "JAN 2026",
    description:
      "Finalist at Delhi's premier hackathon out of hundreds of entries. Engineered VayuVastra, a geo-spatial municipal risk mitigation and anomaly detection dashboard using FastAPI, PostGIS, and Leaflet.",
    type: "hackathon",
  },
  {
    role: "SIH 2026 Internal Hackathon – 2nd Runner-Up",
    company: "Smart India Hackathon",
    duration: "2026",
    description:
      "Awarded 2nd Runner-Up for solving an ISRO problem statement. Built AstraGuard, a physics-informed semiconductor prognostics and anomaly detection platform using FastAPI, XGBoost, and SHAP.",
    type: "hackathon",
  },
  {
    role: "Web Development Intern",
    company: "InAmigos Foundation (IAF)",
    duration: "AUG 2026",
    description:
      "Built and maintained responsive web features as part of a collaborative remote team. Integrated REST APIs and incorporated AI-driven functionality to bridge frontend interfaces with backend services.",
    type: "job",
  },
  {
    role: "Web Development Intern",
    company: "NullClass",
    duration: "OCT 2025 - NOV 2025",
    description:
      "Developed reusable React components and integrated REST APIs across production web modules. Implemented JWT-based authentication and authorization workflows for secure application access. Collaborated on frontend optimization and backend feature integration.",
    type: "job",
  },
  {
    role: "AWS Solutions Architecture Job Simulation",
    company: "Forage (AWS)",
    duration: "2024",
    description:
      "Designed secure cloud-based infrastructures, analyzed systems scaling requirements, and modeled robust multi-region application deployment specifications.",
    type: "simulation",
  },
  {
    role: "Technology Job Simulation",
    company: "Deloitte",
    duration: "2024",
    description:
      "Completed consulting-inspired tasks spanning enterprise system integrations, requirements gathering, technology analysis, and technical mapping.",
    type: "simulation",
  },
  {
    role: "GenAI Powered Data Analytics Job Simulation",
    company: "TATA",
    duration: "2024",
    description:
      "Engineered automated semantic analysis protocols and configured descriptive analytics reporting workflows backed by generative AI models.",
    type: "simulation",
  },
];
