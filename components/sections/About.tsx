"use client";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import SectionReveal from "@/components/ui/SectionReveal";

/* ─────────────────────────────────────────────────────────────────────────────
   Gallery
───────────────────────────────────────────────────────────────────────────── */
const gallery = [
  { src: "/images/m.jpg", alt: "Aryan Pandey", tag: "Profile" },
];

const highlights = [
  " Full Stack Engineering",
  " ML / AI Integration",
  " Real-world project experience",
  " Detail & performance focused",
  " Comfortable with modern stacks",
];

/* ─────────────────────────────────────────────────────────────────────────────
   Tech icons — all SVGs from /public/icons
   Each has: file, label, initial position offsets & float params
───────────────────────────────────────────────────────────────────────────── */
const TECH_ICONS = [
  // Top-left cluster
  { file: "python.svg", label: "Python", x: "4%", y: "8%", size: 52, delay: 0, dur: 7 },
  { file: "react.svg", label: "React", x: "88%", y: "6%", size: 56, delay: 0.5, dur: 8 },
  { file: "fastapi.svg", label: "FastAPI", x: "6%", y: "72%", size: 44, delay: 1, dur: 6.5 },
  { file: "docker.svg", label: "Docker", x: "85%", y: "68%", size: 50, delay: 1.5, dur: 7.5 },
  { file: "nextdotjs.svg", label: "Next.js", x: "82%", y: "38%", size: 40, delay: 0.8, dur: 9 },
  { file: "postgresql.svg", label: "PostgreSQL", x: "5%", y: "42%", size: 46, delay: 0.3, dur: 8.5 },
  { file: "tailwindcss.svg", label: "Tailwind", x: "90%", y: "85%", size: 36, delay: 2, dur: 7 },
  { file: "javascript.svg", label: "JavaScript", x: "18%", y: "90%", size: 38, delay: 1.2, dur: 6 },
  { file: "springboot.svg", label: "Spring Boot", x: "76%", y: "20%", size: 42, delay: 0.6, dur: 9.5 },
  { file: "supabase.svg", label: "Supabase", x: "50%", y: "88%", size: 36, delay: 1.8, dur: 8 },
  { file: "github.svg", label: "GitHub", x: "50%", y: "4%", size: 38, delay: 2.2, dur: 7.5 },
  { file: "nodedotjs.svg", label: "Node.js", x: "30%", y: "6%", size: 40, delay: 0.9, dur: 8 },
];

/* ─────────────────────────────────────────────────────────────────────────────
   FloatingIcon — individual icon that drifts & fades in the bg
───────────────────────────────────────────────────────────────────────────── */
function FloatingIcon({
  file, label, x, y, size, delay, dur,
}: {
  file: string; label: string; x: string; y: string;
  size: number; delay: number; dur: number;
}) {
  const prefersReduced = useReducedMotion();

  const floatKeyframes = prefersReduced
    ? { y: ["0px", "0px"] }
    : {
      y: ["0px", "-14px", "6px", "-10px", "0px"],
      x: ["0px", "6px", "-4px", "8px", "0px"],
      rotate: [0, 1.5, -1, 2, 0],
    };

  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      <motion.div
        animate={floatKeyframes}
        transition={{
          duration: dur,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.4,
        }}
        className="relative group/icon"
      >
        {/* Glass pill backdrop */}
        <div
          className="absolute inset-0 -m-2.5 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 4px 28px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        />
        {/* Icon image */}
        <img
          src={`/icons/${file}`}
          alt={label}
          width={size}
          height={size}
          className="relative z-10 drop-shadow-lg"
          style={{
            opacity: 0.72,
            filter: "brightness(0.9) saturate(0.75)",
            transition: "opacity 0.3s, filter 0.3s",
          }}
          draggable={false}
        />
        {/* Label tooltip on hover (subtle) */}
        <span
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] font-mono text-white/30 tracking-widest opacity-0 group-hover/icon:opacity-100 transition-opacity whitespace-nowrap"
        >
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────────────────────────── */
export default function About() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [ticker, setTicker] = useState(0);

  /* Auto-cycle ticker */
  useEffect(() => {
    const id = setInterval(() => setTicker((p) => (p + 1) % highlights.length), 2200);
    return () => clearInterval(id);
  }, []);

  const close = () => setLightbox(null);
  const prev = () => setLightbox((p) => (p === null ? 0 : (p - 1 + gallery.length) % gallery.length));
  const next = () => setLightbox((p) => (p === null ? 0 : (p + 1) % gallery.length));

  return (
    <section
      id="about"
      className="relative py-28 px-6 bg-[#0a0a0b] text-white overflow-hidden"
    >
      {/* ── Top border ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.05]" />

      {/* ────────────────────────────────────────────────────
          FLOATING TECH ICONS — behind all content
      ──────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden>
        {TECH_ICONS.map((icon) => (
          <FloatingIcon key={icon.file} {...icon} />
        ))}

        {/* Radial vignette to keep centre readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 50% 50%, transparent 30%, rgba(10,10,11,0.85) 75%, rgba(10,10,11,0.97) 100%)",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Section label */}
        <SectionReveal from="left">
          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-600 mb-3">01 / About</p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16">Who I Am</h2>
        </SectionReveal>

        {/* Two-col layout */}
        <div className="grid gap-16 md:grid-cols-2 items-start">

          {/* ══ Gallery side ══ */}
          <SectionReveal from="left">
            <div className="flex flex-col gap-4">

              {/* Primary photo */}
              <motion.div
                className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl cursor-zoom-in group"
                onClick={() => setLightbox(0)}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Subtle coloured glow that bleeds over the photo */}
                <div className="absolute inset-0 z-10 bg-gradient-to-tr from-black/60 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />
                {/* Inner glow ring on hover */}
                <div className="absolute inset-0 z-10 rounded-2xl ring-0 group-hover:ring-1 ring-white/10 transition-all duration-500" />

                <div className="absolute bottom-5 left-5 z-20">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">
                    {gallery[0].tag}
                  </p>
                  <p className="text-sm font-medium text-white/90">Aryan Pandey</p>
                </div>
                <Image
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </motion.div>

              {/* Hack badge strip */}
              <div className="flex flex-wrap gap-2 pt-1">
                {["Hack4Delhi '26 Finalist", "SIH '26 2nd Runner-Up", "5+ Deployments"].map((b) => (
                  <span
                    key={b}
                    className="text-[11px] px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] text-slate-400 tracking-wide backdrop-blur"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* ══ Text side ══ */}
          <SectionReveal from="right">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-slate-300 leading-relaxed text-lg">
                I&apos;m Aryan, a{" "}
                <span className="text-white font-semibold">
                  backend-focused AI systems developer
                </span>{" "}
                building retrieval pipelines and intelligent infrastructure. Currently
                exploring production-grade ML systems for healthcare and governance domains.
              </p>

              <p className="mt-6 text-slate-400 leading-relaxed">
                Interested in: RAG architectures, FastAPI design patterns, vector search
                optimization, document intelligence, explainable AI pipelines, and bridging
                the gap between research and production systems.
              </p>

              <p className="mt-5 text-slate-400 leading-relaxed">
                Outside of code: I approach systems thinking like infrastructure design
                asking why, testing edge cases, and prioritising reliability. Passionate about
                open source and hackathons.
              </p>

              {/* Animated rolling highlight */}
              <div className="mt-8 h-8 overflow-hidden text-sm text-slate-300">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={ticker}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex items-center h-8"
                  >
                    {highlights[ticker]}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ── Inline tech strip — a tighter display of the same icons ── */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker", "React", "Node.js", "Spring Boot"].map((tech) => {
                  const icon = TECH_ICONS.find((t) => t.label === tech);
                  return (
                    <motion.div
                      key={tech}
                      whileHover={{ scale: 1.08, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/[0.07]
                                 bg-white/[0.03] backdrop-blur text-slate-500 text-[10px] font-mono
                                 hover:border-white/15 hover:text-slate-300 transition-colors duration-200"
                    >
                      {icon && (
                        <img
                          src={`/icons/${icon.file}`}
                          alt={tech}
                          width={14}
                          height={14}
                          className="opacity-70"
                          style={{ filter: "brightness(1.1) saturate(0.8)" }}
                        />
                      )}
                      {tech}
                    </motion.div>
                  );
                })}
              </div>

              {/* Stats row */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-8">
                {[
                  { value: "5+", label: "AI Projects" },
                  { value: "3+", label: "Hackathons" },
                  { value: "2", label: "Flagship Apps" },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-bold text-white">{value}</p>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-slate-600 mt-1">{label}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-10 flex gap-3 flex-wrap">
                <a
                  href="#projects"
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-slate-100 transition-colors duration-200"
                >
                  See Projects →
                </a>
                {/* <a
                  href="/resume/Aryan_Resumenew.pdf"
                  target="_blank"
                  data-cursor="hover"
                  className="px-5 py-2.5 rounded-lg border border-white/10 text-slate-300 text-sm hover:border-white/30 hover:text-white transition-all duration-200"
                >
                  Download Résumé
                </a> */}
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>

      {/* ════ LIGHTBOX ════ */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black/85 flex items-center justify-center p-6 cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.88 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.88 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-[480px] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={gallery[lightbox].src}
                alt={gallery[lightbox].alt}
                width={600}
                height={800}
                className="rounded-2xl object-cover w-full"
              />
              <p className="mt-3 text-center text-sm text-slate-400">{gallery[lightbox].alt}</p>

              {gallery.length > 1 && (
                <div className="absolute inset-y-0 -left-14 -right-14 flex items-center justify-between pointer-events-none">
                  {[{ fn: prev, icon: "←" }, { fn: next, icon: "→" }].map(({ fn, icon }) => (
                    <button
                      key={icon}
                      onClick={(e) => { e.stopPropagation(); fn(); }}
                      className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              )}
              <button
                onClick={close}
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition-colors"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
