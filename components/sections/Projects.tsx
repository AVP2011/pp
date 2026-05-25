"use client";

import { motion } from "motion/react";
import { projects, type Project } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">More Projects</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            A collection of engineering experiments, ML research, and end-to-end fullstack systems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => p.title !== "CareBridge AI")
            .map((project, idx) => {
            const isFeatured = project.featured ?? false;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className={`group relative rounded-2xl border 
                ${isFeatured ? "border-white/20" : "border-white/10"}
                bg-white/5 backdrop-blur p-6
                transition-shadow duration-300
                hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]`}
              >
                {/* Featured badge */}
                {isFeatured && (
                  <span
                    className="absolute top-4 right-4 text-xs px-3 py-1
                  rounded-full bg-white/10 text-white"
                  >
                    Featured
                  </span>
                )}

                {project.title === "ScholarSync" && (
                  <span
                    className="absolute top-4 left-4 text-xs px-2 py-0.5
                  rounded-full bg-purple-600 text-white"
                  >
                    ML / AI
                  </span>
                )}

                {/* Title */}
                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`text-xs rounded-full px-3 py-1 transition ${tech === "Machine Learning"
                          ? "bg-purple-900/40 text-purple-300 border border-purple-400"
                          : "bg-white/10 text-slate-200 group-hover:bg-white/15"
                        }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Divider */}
                <div className="mt-6 h-px w-full bg-white/10" />

                {/* Links */}
                <div className="mt-4 flex gap-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      data-cursor="hover"
                      className="text-sm font-medium text-white
                      underline-offset-4 hover:underline"
                    >
                      GitHub →
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      data-cursor="hover"
                      className="text-sm font-medium text-white
                      underline-offset-4 hover:underline"
                    >
                      Live →
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
