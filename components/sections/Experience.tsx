"use client";

import { motion } from "motion/react";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";
import { Briefcase, Trophy, Cpu, ExternalLink, Award, CheckCircle2 } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 px-6 bg-black text-white border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header: Pure White + Muted Zinc */}
        <SectionReveal>
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-3">
              Track Record &amp; Proof of Competence
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Professional Journey <span className="text-zinc-500">&amp; Credentials</span>
            </h2>
            <p className="mt-4 text-zinc-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Software engineering roles, hackathon finishes, enterprise architecture simulations, and verified industry credentials.
            </p>
          </div>
        </SectionReveal>

        {/* 2-Column Consolidated Layout: Left 50% Timeline, Right 50% Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14">
          
          {/* ══ LEFT COLUMN: Timeline ══ */}
          <SectionReveal from="left">
            <div>
              <div className="flex items-center gap-2.5 mb-8">
                <Briefcase className="w-4 h-4 text-zinc-400" />
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                  Engineering &amp; Competition History
                </h3>
              </div>

              <div className="relative border-l border-white/[0.09] pl-6 sm:pl-8 space-y-10 ml-3">
                {experience.map((item, index) => {
                  let Icon = Briefcase;
                  let iconColor = "text-zinc-300 border-white/20 bg-white/[0.04]";
                  if (item.type === "hackathon") {
                    Icon = Trophy;
                    iconColor = "text-zinc-100 border-white/30 bg-white/[0.07]";
                  } else if (item.type === "simulation") {
                    Icon = Cpu;
                    iconColor = "text-zinc-400 border-white/10 bg-white/[0.03]";
                  }

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: index * 0.06 }}
                      className="relative group"
                    >
                      {/* Node Bullet */}
                      <span
                        className={`absolute -left-[37px] sm:-left-[45px] top-0.5 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110 ${iconColor}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>

                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-base font-bold text-white group-hover:text-zinc-200 transition-colors">
                          {item.role}
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider shrink-0 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded">
                          {item.duration}
                        </span>
                      </div>

                      <p className="text-xs font-mono text-zinc-400 mt-1">
                        {item.company}
                      </p>

                      <p className="mt-2.5 text-xs text-zinc-400 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          {/* ══ RIGHT COLUMN: Verified Credentials & Benchmarks ══ */}
          <SectionReveal from="right">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-zinc-400" />
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                    Verified Honors &amp; Certifications
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">
                  {certifications.length} Credentials
                </span>
              </div>

              {/* Grid of Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {certifications.slice(0, 8).map((cert, index) => {
                  const isTopAward = cert.title.includes("HACK4DELHI") || cert.title.includes("Innovation") || cert.title.includes("Oracle") || cert.title.includes("SIH");
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.04 }}
                      whileHover={{ y: -2 }}
                      className={`group relative flex flex-col justify-between rounded-xl border p-4 bg-[#0F0F12] transition-all hover:border-white/20 hover:shadow-lg ${
                        isTopAward ? "border-white/15" : "border-white/[0.07]"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-1 mb-1.5">
                          <h4 className="text-xs font-semibold text-zinc-200 leading-snug group-hover:text-white transition-colors">
                            {cert.title}
                          </h4>
                          {isTopAward && (
                            <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-zinc-300 mt-1" />
                          )}
                        </div>

                        <p className="text-[10px] font-mono text-zinc-500">
                          {cert.issuer} • {cert.year}
                        </p>
                      </div>

                      {cert.link && (
                        <div className="mt-3 pt-2.5 border-t border-white/[0.05] flex items-center justify-between">
                          <span className="text-[9px] font-mono text-zinc-600">ID Verified</span>
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-400 hover:text-white transition-colors"
                          >
                            Verify <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Research & Production Specialization Tags */}
              <div className="mt-6 p-4 rounded-xl border border-white/[0.06] bg-[#0c0c0e]">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-3">
                  Production Depth &amp; Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Agentic RAG Workflows",
                    "OCR Preprocessing",
                    "Deterministic Validation",
                    "FastAPI Sub-15ms Latency",
                    "PostgreSQL RLS",
                    "Random Forest Trust Calibration",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-400 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded-md"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 text-zinc-500" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

        </div>
      </div>
    </section>
  );
}
