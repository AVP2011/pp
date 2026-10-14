"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/ui/SectionReveal";

const PHILOSOPHY_PRINCIPLES = [
  {
    index: "01",
    tag: "Reliability First",
    title: "Build for the 99th Percentile Edge Case.",
    description:
      "Great systems don't just handle happy paths — they are engineered for the worst possible inputs, degraded dependencies, and unpredictable human interactions. Every architecture decision starts with: 'What breaks this under load?'",
    icon: (
      <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
  },
  {
    index: "02",
    tag: "Production AI",
    title: "Intelligence is Infrastructure, Not Magic.",
    description:
      "LLMs are non-deterministic modules in a deterministic system. Real AI engineering requires defensive input sanitization, structured schemas, hybrid rule-based grounding, and verifiable audit trails for regulatory compliance.",
    icon: (
      <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    index: "03",
    tag: "Backend Excellence",
    title: "The Schema is the Contract.",
    description:
      "Poor data modelling creates tech debt that compounds exponentially. Schemas must be designed before writing queries — understanding access patterns, index selectivity, cardinality, and transaction boundaries before the first migration.",
    icon: (
      <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
  {
    index: "04",
    tag: "Growth Mindset",
    title: "Ship, Measure, Iterate. Repeat.",
    description:
      "Research remains theoretical until it survives production traffic. The true discipline of software engineering lives in telemetry, latency profiling, error budgets, and closing the feedback loop between system design and user impact.",
    icon: (
      <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function ScrollStackCards() {
  return (
    <section
      id="philosophy"
      className="relative bg-black py-24 md:py-32 px-6 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle technical background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header: Pure White + Muted Zinc */}
        <SectionReveal>
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-3">
              Core Principles
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Engineering <span className="text-zinc-500">Philosophy</span>
            </h2>
            <p className="mt-4 text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
              Architectural rules and systems thinking that govern how I design, validate, and ship production software.
            </p>
          </div>
        </SectionReveal>

        {/* 2x2 Grid (Cuts height by 35% and kills narrow single-column tunnel) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PHILOSOPHY_PRINCIPLES.map((principle, idx) => (
            <SectionReveal key={principle.index} delay={idx * 0.08} from="bottom">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="group relative flex flex-col justify-between h-full rounded-2xl border border-white/[0.07] bg-[#0F0F12] p-8 md:p-9 transition-all duration-300 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
              >
                {/* Subtle top shimmer on hover */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/25 transition-all" />

                <div>
                  {/* Top Bar: Icon + Index + Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors">
                        {principle.icon}
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500 tracking-wider">
                        {principle.index} / 04
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      {principle.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight leading-snug mb-4 group-hover:text-zinc-100 transition-colors">
                    {principle.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm md:text-[15px] leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                {/* Subtle bottom edge indicator */}
                <div className="mt-8 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-zinc-600">
                  <span>Architecture Standard</span>
                  <span className="group-hover:text-zinc-400 transition-colors">Verified In Production →</span>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
