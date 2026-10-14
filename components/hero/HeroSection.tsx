"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

// Titles from Aryan's resume to cycle through with typewriter
const TYPEWRITER_WORDS = [
  "a Builder",
  "an AI Systems Engineer",
  "a Backend Architect",
  "an Applied ML Developer",
  "a Full-Stack Builder",
];

function TypewriterText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = TYPEWRITER_WORDS[wordIndex];

    // Pause when full word is typed
    if (!isDeleting && subIndex === currentWord.length) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    // Pause before typing next word after deleting
    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
      return;
    }

    // Typing speed (65ms) vs deleting speed (30ms)
    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      },
      isDeleting ? 30 : 65
    );

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, wordIndex]);

  return (
    <span className="inline-flex items-center">
      <span
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 45%, #71717a 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {TYPEWRITER_WORDS[wordIndex].substring(0, subIndex)}
      </span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
        className="inline-block ml-1 text-zinc-400 font-light"
        style={{ WebkitTextFillColor: "#71717a" }}
      >
        |
      </motion.span>
    </span>
  );
}

export default function HeroSection() {
  // Scroll exit effects when scrolling down out of the hero section
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const exitOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.7, 0]);
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[92vh] w-full flex flex-col justify-between items-center text-center overflow-hidden bg-[#0a0a0c]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Background Dot Grid ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.14 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* ── Film Grain Noise Overlay ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.02 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: "url('/images/noise.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* ── Subtle Center Ambient Glow (Monochrome/Slate only) ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 60%)",
        }}
      />

      {/* ── Top Rule ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.06]" />

      {/* ════════════════ MAIN CONTENT (Bold Centered Typography) ════════════════ */}
      <motion.div
        style={{ opacity: exitOpacity, scale: exitScale, y: exitY }}
        className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-32 sm:pt-36 md:pt-40 pb-14 flex-1 flex flex-col justify-center items-center"
      >
        {/* Category Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[11px] sm:text-xs font-mono tracking-[0.28em] uppercase text-zinc-500 font-medium mb-5"
        >
          AI SYSTEMS · RAG PIPELINES · FASTAPI · FULL-STACK
        </motion.p>

        {/* Main Headline with Typewriter */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.15] mb-5 select-none flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5"
        >
          <span>I&apos;m Aryan,</span>
          <TypewriterText />
        </motion.h1>

        {/* Bio Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8 font-normal"
        >
          Computer Engineering student building production AI systems, RAG pipelines, and intelligent document processing with FastAPI, PyTorch, and PostgreSQL. Creator of CareBridge AI. Focused on reliable, high-throughput AI engineering.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-4 w-full sm:w-auto px-4 sm:px-0"
        >
          <a
            href="#projects"
            data-cursor="hover"
            className="w-full sm:w-auto justify-center group px-7 py-3 rounded-xl bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-all duration-200 shadow-[0_4px_24px_rgba(255,255,255,0.12)] flex items-center gap-2 cursor-pointer"
          >
            <span>View Projects</span>
            <span className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
          </a>

          <a
            href="/resume/Aryan_Pandey_Resume-6.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="w-full sm:w-auto justify-center group px-7 py-3 rounded-xl bg-white/[0.04] border border-white/12 text-white/90 text-sm font-medium hover:bg-white/10 hover:border-white/25 transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            <span>Resume</span>
            <span className="text-zinc-400 group-hover:text-white transition-colors duration-200">↗</span>
          </a>
        </motion.div>
      </motion.div>

      {/* ── Bottom Section Cue (01 / ABOUT) ── */}
      <motion.div
        style={{ opacity: exitOpacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pb-8 flex items-center justify-between pointer-events-none"
      >
        <span className="text-[11px] font-mono tracking-[0.25em] text-zinc-600 uppercase">
          01 / INTRO
        </span>

        {/* Subtle scroll cue */}
        <a
          href="#about"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-zinc-500 hover:text-white transition-colors"
        >
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase">EXPLORE</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-6 bg-gradient-to-b from-zinc-500 to-transparent"
          />
        </a>

        <div className="w-16 hidden sm:block" />
      </motion.div>
    </section>
  );
}
