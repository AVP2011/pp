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
    // github omitted intentionally (private repo)
    // live omitted intentionally (not deployed yet)
  },


  {
    title: "TalentHub",
    description:
      "Job and course discovery platform featuring filtering, profile management, and secure authentication.",
    tech: ["React", "TypeScript", "TailwindCSS", "Supabase"],
    github: "https://github.com/Aryan201105/talent-path-connect-hub",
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
