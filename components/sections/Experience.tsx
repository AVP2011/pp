"use client";

import { motion } from "motion/react";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 bg-black text-white"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm">
            While my professional experience is currently early-stage, I focus
            on building strong fundamentals, shipping real projects, and
            learning fast. I actively seek opportunities where I can contribute,
            grow, and take ownership of meaningful frontend work.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-white/10 pl-8 space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative"
            >
              {/* Dot */}
              <span
                className="absolute -left-[41px] top-1 h-3 w-3 rounded-full
                bg-white"
              />

              <h3 className="text-lg font-semibold">{item.role}</h3>

              <p className="mt-1 text-sm text-slate-400">
                {item.company} • {item.duration}
              </p>

              <p className="mt-3 text-sm text-slate-300 max-w-2xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
