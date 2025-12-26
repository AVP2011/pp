"use client";

import { motion } from "motion/react";
import FloatingTech from "./FloatingTech";
export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex items-center justify-center">
      {/* ===== Animated Gradient Background ===== */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br 
        from-slate-950 via-black to-indigo-950"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />
{/* ===== Abstract Motion Background ===== */}
<div className="absolute inset-0 overflow-hidden">
  {/* Soft moving light */}
  <motion.div
    className="absolute top-1/3 left-1/4 h-[500px] w-[500px]
    rounded-full bg-indigo-500/10 blur-[120px]"
    animate={{
      x: [0, 120, -60, 0],
      y: [0, -80, 60, 0],
    }}
    transition={{
      duration: 40,
      repeat: Infinity,
      ease: "linear",
    }}
  />

  {/* Secondary ambient light */}
  <motion.div
    className="absolute bottom-1/4 right-1/4 h-[420px] w-[420px]
    rounded-full bg-blue-500/10 blur-[140px]"
    animate={{
      x: [0, -100, 60, 0],
      y: [0, 80, -40, 0],
    }}
    transition={{
      duration: 45,
      repeat: Infinity,
      ease: "linear",
    }}
  />
<FloatingTech />
  {/* Demon red edge glow */}
  <motion.div
    className="absolute top-1/2 -right-40 h-[300px] w-[300px]
    rounded-full bg-red-600/10 blur-[160px]"
    animate={{ y: [0, 80, 0] }}
    transition={{
      duration: 55,
      repeat: Infinity,
      ease: "linear",
    }}
  />
</div>

      {/* ===== Demon Red Accent ===== */}
      <motion.div
        className="absolute top-1/4 -right-32 h-[300px] w-[300px] 
        rounded-full bg-red-600/10 blur-[140px]"
        animate={{ y: [0, 60, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* ===== Grain Overlay ===== */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "url('/images/noise.png')" }}
      />

      {/* ===== Content ===== */}
      <motion.div
        className="relative z-10 max-w-4xl px-6 text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Role Badge */}
        <div
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5
        rounded-full border border-white/15 bg-white/5 text-sm text-slate-200"
        >
          <span className="h-2 w-2 rounded-full bg-green-400" />
          Frontend Developer
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
          Aryan Vinay Pandey
        </h1>

        <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
          I build modern, performant, and visually polished web experiences with
          a strong focus on motion, detail, and usability.
        </p>

        {/* CTA */}
        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#projects"
            data-cursor="hover"
            className="px-7 py-3 rounded-xl bg-white text-black font-medium
            hover:scale-105 transition-transform"
          >
            View Projects
          </a>

          <a
            href="/resume/aryan_resume.pdf"
            target="_blank"
            data-cursor="hover"
            className="px-7 py-3 rounded-xl border border-white/20 text-white
            hover:bg-white/10 transition"
          >
            Download Resume
          </a>
        </div>
      </motion.div>
  

      {/* ===== Scroll Indicator ===== */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2
        text-slate-400 text-xs tracking-widest"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        SCROLL
      </motion.div>
    </section>
  );
}
