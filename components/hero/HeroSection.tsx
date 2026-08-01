"use client";

import { motion } from "motion/react";
import { useState, useEffect } from "react";
import FloatingTech from "./FloatingTech";

export default function HeroSection() {
  const roles = [
    "Backend & AI Systems Developer",
    "Retrieval Pipeline Engineer",
    "Full Stack Builder",
    "Hack4Delhi 2026 Finalist 🏆"
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setFade(true);
      }, 700);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* ===== Base Animated Gradient ===== */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br
        from-slate-950 via-black to-indigo-950"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* ===== Abstract Orbital Motion (Rayo-style) ===== */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary ambient orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-[520px] w-[520px]
          rounded-full bg-indigo-500/10 blur-[160px]"
          animate={{ rotate: 360 }}
          transition={{
            duration: 120,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Secondary ambient orb */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-[420px] w-[420px]
          rounded-full bg-blue-500/10 blur-[150px]"
          animate={{ rotate: -360 }}
          transition={{
            duration: 160,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Demon red edge light */}
        <motion.div
          className="absolute top-1/3 -right-48 h-[320px] w-[320px]
          rounded-full bg-red-600/10 blur-[180px]"
          animate={{ y: [0, 120, 0] }}
          transition={{
            duration: 90,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* ===== Floating Tech Logos (Correct style & size) ===== */}
      <FloatingTech />

      {/* ===== Content ===== */}
      <motion.div
        className="relative z-10 max-w-4xl px-6 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Role Badge */}
        <div
          className="mb-6 inline-flex items-center gap-2 px-4 py-1.5
          rounded-full border border-white/15 bg-white/5
          text-sm text-slate-200"
        >
          <span
            className={`transition-opacity duration-700 ${fade ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {roles[roleIndex]}
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
          Aryan Vinay Pandey
        </h1>

        <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Building healthcare and governance-focused <span className="text-white font-medium">intelligent systems</span> using RAG pipelines, FastAPI, and retrieval-driven AI architectures.
        </p>

        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="animate-pulse bg-green-400 w-2 h-2 rounded-full inline-block"></span>
          <span className="text-sm text-slate-400">
            Flagship Project: CareBridge AI
          </span>
        </div>


        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            data-cursor="hover"
            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-white text-black font-medium
            hover:scale-105 transition-transform text-center"
          >
            View Projects
          </a>

          <a
            href="/resume/Aryan_Resumenew.pdf"
            target="_blank"
            data-cursor="hover"
            className="w-full sm:w-auto px-7 py-3 rounded-xl border border-white/20 text-white
            hover:bg-white/10 transition text-center"
          >
            View / Print Resume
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
