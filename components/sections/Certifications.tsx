"use client";

import { motion } from "motion/react";
import { certifications } from "@/data/certifications";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-16 px-6 bg-black text-white border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header - More Compact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-xl font-bold tracking-widest uppercase opacity-40">
            Professional Benchmarks
          </h2>
        </motion.div>

        {/* Certifications Grid - Smaller, more subtle cards */}
        <SectionReveal from="bottom">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => {
            const isHack4Delhi = cert.title.toUpperCase().includes('HACK4DELHI');
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group relative flex flex-col rounded-lg border p-4 bg-white/[0.02] transition-all hover:bg-white/[0.05] ${isHack4Delhi ? "border-yellow-400/30" : "border-white/5"
                  }`}
              >
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h3 className="text-xs font-semibold leading-snug text-slate-200">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="text-[10px] text-slate-500 font-medium">
                    {cert.issuer} • {cert.year}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors"
                      >
                        Verification →
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        </SectionReveal>
      </div>
    </section>
  );
}
