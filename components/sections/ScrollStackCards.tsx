"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "motion/react";

// ──────────────────────────────────────────────────
//  Card data
// ──────────────────────────────────────────────────

const CARDS = [
  {
    index: "01",
    label: "Engineering Philosophy",
    title: "Build for the 99th Percentile Edge Case.",
    description:
      "Great systems don't just handle happy paths — they're designed for the worst possible inputs, the highest possible load, and the most unpredictable users. Every architecture decision I make starts with 'what breaks this?'",
    accent: "from-indigo-600/20 to-indigo-800/0",
    accentLine: "bg-indigo-500",
    tag: "Reliability First",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
  },
  {
    index: "02",
    label: "AI Systems Thinking",
    title: "Intelligence is Infrastructure, Not Magic.",
    description:
      "LLMs are components in a larger pipeline — not black boxes to worship. Real AI systems engineering means deterministic validation layers, retrieval augmentation, structured outputs, and honest explainability for humans who depend on the output.",
    accent: "from-violet-600/20 to-violet-800/0",
    accentLine: "bg-violet-500",
    tag: "Production AI",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    index: "03",
    label: "Data Architecture",
    title: "The Schema is the Contract.",
    description:
      "Poor data modelling creates tech debt that compounds exponentially. I design schemas before writing a single query — understanding access patterns, cardinality, consistency requirements, and indexing strategy before the first migration.",
    accent: "from-blue-600/20 to-blue-800/0",
    accentLine: "bg-blue-500",
    tag: "Backend Excellence",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
  },
  {
    index: "04",
    label: "Continuous Learning",
    title: "Ship, Measure, Iterate. Repeat.",
    description:
      "Research stays research until it ships. I close the loop between building and learning — reading papers, running experiments, and deploying results into real systems. The gap between 'tried locally' and 'running in production' is where real engineering happens.",
    accent: "from-emerald-600/20 to-emerald-800/0",
    accentLine: "bg-emerald-500",
    tag: "Growth Mindset",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

// ──────────────────────────────────────────────────
//  Single sticky card
// ──────────────────────────────────────────────────

interface StickyCardProps {
  card: (typeof CARDS)[0];
  cardIndex: number;
  totalCards: number;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

function StickyCard({ card, cardIndex, totalCards, containerRef }: StickyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Scale down slightly as next cards stack
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.95, 1, 1 - (totalCards - cardIndex - 1) * 0.025]
  );

  const springScale = useSpring(scale, { stiffness: 180, damping: 30 });

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{ top: `${80 + cardIndex * 18}px` }}
    >
      <motion.div
        style={{ scale: springScale }}
        className={`
          relative mx-auto max-w-3xl w-full
          rounded-2xl border border-white/10
          bg-gradient-to-br from-[#111111] to-[#0a0a0a]
          backdrop-blur-xl
          shadow-[0_32px_80px_rgba(0,0,0,0.5)]
          overflow-hidden
          p-8 md:p-10
        `}
      >
        {/* Top accent gradient glow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-60 pointer-events-none`} />
        {/* Left accent line */}
        <div className={`absolute left-0 top-8 bottom-8 w-[2px] ${card.accentLine} opacity-70 rounded-full`} />
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="relative z-10">
          {/* Header row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Icon box */}
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
                {card.icon}
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-600 mb-0.5">
                  {card.label}
                </p>
                <span className="text-[10px] font-mono text-slate-700">
                  {card.index} / {String(totalCards).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Tag chip */}
            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-slate-500">
              {card.tag}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight tracking-tight mb-5">
            {card.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl">
            {card.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ──────────────────────────────────────────────────
//  Main section export
// ──────────────────────────────────────────────────

export default function ScrollStackCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="philosophy"
      className="relative bg-black py-24 md:py-32 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-mono uppercase tracking-[0.25em] text-slate-600 mb-4"
          >
            What I Believe
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            Engineering{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
              Philosophy
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-slate-500 text-sm max-w-md mx-auto"
          >
            Scroll to explore the principles that drive every line of code.
          </motion.p>
        </div>

        {/* ── Stacking cards container ── */}
        <div
          ref={containerRef}
          className="relative space-y-[6vh]"
          style={{ paddingBottom: "15vh" }}
        >
          {CARDS.map((card, i) => (
            <StickyCard
              key={card.index}
              card={card}
              cardIndex={i}
              totalCards={CARDS.length}
              containerRef={containerRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
