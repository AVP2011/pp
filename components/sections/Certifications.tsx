"use client";

import { motion } from "motion/react";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-28 px-6 bg-black text-white"
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Certifications
          </h2>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Continuous learning through recognized platforms and
            industry-backed programs.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl border border-white/10 
              bg-white/5 backdrop-blur p-6 overflow-hidden"
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 h-full w-[2px]
                bg-gradient-to-b from-white/40 via-white/10 to-transparent
                opacity-0 group-hover:opacity-100 transition"
              />

              {/* Subtle hover glow */}
              <div
                className="absolute inset-0 bg-gradient-to-br
                from-white/10 via-transparent to-transparent
                opacity-0 group-hover:opacity-100 transition"
              />

              {/* Content */}
              <h3 className="relative z-10 text-lg font-semibold">
                {cert.title}
              </h3>

              <p className="relative z-10 mt-2 text-sm text-slate-300">
                {cert.issuer}
                <span className="text-slate-500"> • {cert.year}</span>
              </p>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  data-cursor="hover"
                  className="relative z-10 mt-4 inline-flex items-center
                  gap-1 text-sm text-white/90
                  underline-offset-4 hover:underline"
                >
                  View Certificate
                  <span className="opacity-70">→</span>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
