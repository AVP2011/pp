export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "TalentHub",
    description:
      "Job and course discovery platform featuring filtering, profile management, and secure authentication.",
    tech: ["React", "TypeScript", "TailwindCSS", "Supabase"],
    github: "https://github.com/Aryan201105/talent-path-connect-hub",
    featured: true,
  },
  {
    title: "SkillVerse",
    description:
      "Smart learning and placement platform with job matching, resume uploads, and application tracking.",
    tech: ["React", "TailwindCSS", "Spring Boot"],
    github: "",
    featured: true,
  },
  {
    title: "BrokaZero",
    description:
      "Personal finance tracker with interactive dashboards and category-based insights.",
    tech: ["React", "FastAPI", "PostgreSQL"],
    github: "https://github.com/AVP2011/BrokaZero",
    featured: true,
  },
  {
    title: "InternArena",
    description:
      "Internship browsing platform inspired by Internshala with a responsive UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/AVP2011/Internshala_C",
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
