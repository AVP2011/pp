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
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, index) => {
            const isHack4Delhi = cert.title.toUpperCase().includes('HACK4DEHLI');
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group relative flex flex-col rounded-xl border p-4 transition duration-300 hover:scale-[1.02] bg-white/5 backdrop-blur overflow-hidden ${isHack4Delhi ? "border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.2)]" : "border-white/10"
                  }`}
              >
                {/* Subtle hover glow */}
                <div
                  className="absolute inset-0 bg-gradient-to-br
                  from-white/10 via-transparent to-transparent
                  opacity-0 group-hover:opacity-100 transition"
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-base font-semibold leading-snug">
                      {cert.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-400 whitespace-nowrap bg-black/20 px-2 py-0.5 rounded border border-white/5">
                      {cert.year}
                    </span>
                  </div>

                  <p className="mt-2 text-xs md:text-sm text-slate-400 mb-6 font-medium">
                    {cert.issuer}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/5">
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        data-cursor="hover"
                        className="inline-flex items-center gap-1 text-sm text-white/90 underline-offset-4 hover:underline"
                      >
                        View Certificate
                        <span className="opacity-70">→</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
