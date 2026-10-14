"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects, type Project } from "@/data/projects";
import { 
  FileText, Database, ShieldCheck, Brain, Server, 
  Layers, CheckCircle2, ArrowRight, Play, ExternalLink
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
//  Sky backgrounds — cycling for subtle atmosphere
// ─────────────────────────────────────────────────────────────────────────────

const SKY_IMAGES = [
  "/images/SC.jpg",
  "/images/WhatsApp%20Image%202026-10-13%20at%2019.24.20.jpeg",
  "/images/WhatsApp%20Image%202026-10-13%20at%2019.24.20%20(1).jpeg",
];

// Senior monochrome/subtle accents (killing neon rainbow tints)
const SENIOR_ACCENTS = [
  { line: "bg-zinc-300", glow: "rgba(255,255,255,0.12)", pill: "border-white/15 bg-white/[0.04] text-zinc-300", text: "text-zinc-200" },
  { line: "bg-zinc-400", glow: "rgba(255,255,255,0.10)", pill: "border-white/15 bg-white/[0.04] text-zinc-300", text: "text-zinc-200" },
  { line: "bg-zinc-300", glow: "rgba(255,255,255,0.12)", pill: "border-white/15 bg-white/[0.04] text-zinc-300", text: "text-zinc-200" },
  { line: "bg-zinc-400", glow: "rgba(255,255,255,0.10)", pill: "border-white/15 bg-white/[0.04] text-zinc-300", text: "text-zinc-200" },
];

// ─────────────────────────────────────────────────────────────────────────────
//  Anime.js letter split for title
// ─────────────────────────────────────────────────────────────────────────────

function SplitTitle({ text, className, animKey }: { text: string; className?: string; animKey: string }) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const prevKey = useRef<string>("");

  useEffect(() => {
    if (prevKey.current === animKey) return;
    prevKey.current = animKey;
    const el = containerRef.current;
    if (!el) return;
    (async () => {
      const { animate: animeAnimate, stagger } = await import("animejs");
      const spans = el.querySelectorAll("span.letter");
      spans.forEach((s) => ((s as HTMLElement).style.opacity = "0"));
      animeAnimate(spans, {
        opacity: [0, 1],
        translateY: ["20%", "0%"],
        duration: 400,
        easing: "easeOutExpo",
        delay: stagger(20, { start: 20 }),
      });
    })();
  }, [animKey]);

  const words = text.split(" ");
  return (
    <h2 ref={containerRef} className={className}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          {word.split("").map((ch, ci) => (
            <span
              key={ci}
              className="letter inline-block"
              style={{ opacity: 0 }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────────────────────────────────────

function getYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}

function normalizeVideoPath(v: string) {
  return v.startsWith("public/") ? "/" + v.slice("public/".length) : v;
}

// ─────────────────────────────────────────────────────────────────────────────
//  ScholarSync Dark-Mode Architecture Preview
// ─────────────────────────────────────────────────────────────────────────────

function ScholarSyncPreview({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="relative w-full h-full bg-[#0c0c0f] p-6 flex flex-col justify-between overflow-hidden">
      {/* Title Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <span className="text-[11px] font-mono text-zinc-400 ml-2">
            scholar-verify::model_eval.py
          </span>
        </div>
        <span className="text-[10px] font-mono text-zinc-500 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]">
          Random Forest v2.1
        </span>
      </div>

      {/* Blueprint Architecture Grid */}
      <div className="my-auto py-4 space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-xl border border-white/[0.06] bg-[#121215] text-center">
            <Database className="w-4 h-4 text-zinc-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-white">Ingestion Engine</p>
            <p className="text-[10px] font-mono text-zinc-500 mt-0.5">Schema parse</p>
          </div>
          <div className="p-3 rounded-xl border border-white/20 bg-white/[0.04] text-center relative">
            <Brain className="w-4 h-4 text-zinc-200 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-white">Classifier</p>
            <p className="text-[10px] font-mono text-zinc-400 mt-0.5">Gini Impurity</p>
          </div>
          <div className="p-3 rounded-xl border border-white/[0.06] bg-[#121215] text-center">
            <Server className="w-4 h-4 text-zinc-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-white">FastAPI Route</p>
            <p className="text-[10px] font-mono text-zinc-500 mt-0.5">&lt; 15ms REST</p>
          </div>
        </div>

        {/* Verification Status Banner */}
        <div className="p-3.5 rounded-xl border border-white/[0.08] bg-[#141418] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-zinc-300" />
            <div>
              <p className="text-xs font-semibold text-zinc-200">Trust Adjudication Output</p>
              <p className="text-[10px] font-mono text-zinc-500">Domain Auth: PASS · Risk: LOW</p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-zinc-300 bg-white/10 px-2.5 py-1 rounded border border-white/15">
            94.8% Legitimate
          </span>
        </div>
      </div>

      {/* Play Video Trigger Bar */}
      <button
        onClick={onPlay}
        className="w-full flex items-center justify-between py-2.5 px-4 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/10 hover:border-white/30 transition-all cursor-pointer group"
      >
        <span className="flex items-center gap-2 text-xs font-mono text-zinc-300">
          <Play className="w-3.5 h-3.5 fill-current text-white group-hover:scale-110 transition-transform" />
          Watch System Walkthrough Demo
        </span>
        <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
          Video Player →
        </span>
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Hero Media Display
// ─────────────────────────────────────────────────────────────────────────────

function HeroMedia({ project }: { project: Project }) {
  const [playing, setPlaying] = useState(false);
  const video = project.video || "";
  const ytId = getYouTubeId(video);

  if (project.title === "ScholarSync" && !playing) {
    return <ScholarSyncPreview onPlay={() => setPlaying(true)} />;
  }

  if (ytId) {
    if (playing) {
      return (
        <div className="absolute inset-0 w-full h-full bg-black">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&controls=1&modestbranding=1&rel=0`}
            allow="autoplay; fullscreen"
            style={{ border: 0 }}
          />
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={() => setPlaying(true)}
        className="absolute inset-0 w-full h-full group/play cursor-pointer text-left bg-[#0c0c0e]"
        aria-label="Play video preview"
      >
        <img
          src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
          alt=""
          className="w-full h-full object-cover opacity-80 group-hover/play:opacity-95 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-black/40 group-hover/play:bg-black/20 transition-colors" />
        <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-2xl backdrop-blur transition-all duration-300 group-hover/play:scale-110">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </span>
        </span>
        <span className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-black/80 border border-white/10 rounded px-2.5 py-1 pointer-events-none">
          <span className="text-[10px] text-zinc-300 font-mono">Watch Preview</span>
        </span>
      </button>
    );
  }

  const src = normalizeVideoPath(video);
  return (
    <div className="relative w-full h-full flex items-center justify-center bg-[#070709] overflow-hidden">
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-contain relative z-10"
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  PROJECT SHOWCASE (All featured flagships within the same story div)
// ─────────────────────────────────────────────────────────────────────────────

function ProjectShowcase({ projects }: { projects: Project[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = projects.length;
  const project = projects[currentIndex];
  const accent = SENIOR_ACCENTS[currentIndex % SENIOR_ACCENTS.length];
  const skyImg = SKY_IMAGES[currentIndex % SKY_IMAGES.length];

  const goToProject = useCallback(
    (index: number) => {
      if (index === currentIndex) return;
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    },
    [currentIndex]
  );

  const nextProject = useCallback(() => {
    if (currentIndex < total - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, total]);

  const prevProject = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  // Smooth wheel navigation over the card
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let lastWheelTime = 0;
    const cooldownMs = 600;

    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime < cooldownMs) {
        if (Math.abs(e.deltaY) > 10) e.preventDefault();
        return;
      }

      if (e.deltaY > 25) {
        if (currentIndex < total - 1) {
          e.preventDefault();
          lastWheelTime = now;
          setDirection(1);
          setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
        }
      } else if (e.deltaY < -25) {
        if (currentIndex > 0) {
          e.preventDefault();
          lastWheelTime = now;
          setDirection(-1);
          setCurrentIndex((prev) => Math.max(prev - 1, 0));
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [currentIndex, total]);

  // Touch swipe support for mobile
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    const dy = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      if (dx > 35) {
        nextProject();
      } else if (dx < -35) {
        prevProject();
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full px-3 sm:px-6 md:px-8 lg:px-10 max-w-[1560px] mx-auto select-none mb-16"
    >
      {/* THE SINGLE CARD DIV - Responsive on mobile (h-auto), viewport-fitted on desktop */}
      <div className="relative w-full h-auto min-h-0 md:h-[calc(100vh-140px)] md:min-h-[580px] md:max-h-[760px] rounded-3xl overflow-hidden border border-white/[0.08] shadow-[0_32px_100px_rgba(0,0,0,0.9)] bg-[#0d0d10]">
        
        {/* Subtle Sky Background Cross-fade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={skyImg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
          >
            <img
              src={skyImg}
              alt=""
              className="w-full h-full object-cover scale-105"
              style={{ filter: "brightness(0.42) saturate(1.25) contrast(1.08)" }}
              draggable={false}
            />
            {/* Scrim: Darker on left to protect text readability, clearer on right to reveal sky and clouds */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/50" />
          </motion.div>
        </AnimatePresence>

        {/* Left accent spine */}
        <div className={`absolute left-0 top-0 bottom-0 w-[3px] ${accent.line} opacity-60 z-20 transition-colors duration-500`} />

        {/* Top Bar: Section Title + Chapter Pill Switcher */}
        <div className="absolute top-4 left-4 right-4 md:top-5 md:left-10 md:right-10 z-30 flex items-center justify-between pointer-events-none gap-2">
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400">
              Selected Work // Flagship Systems
            </span>
          </div>

          {/* Interactive Chapter Pills */}
          <div className="flex items-center gap-1 sm:gap-1.5 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full p-1 sm:p-1.5 shadow-2xl pointer-events-auto overflow-x-auto max-w-full">
            {projects.map((p, idx) => (
              <button
                key={p.title}
                onClick={() => goToProject(idx)}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  currentIndex === idx
                    ? "bg-white text-black font-bold shadow-md scale-105"
                    : "text-zinc-400 hover:text-white hover:bg-white/10"
                }`}
              >
                0{idx + 1} {p.title}
              </button>
            ))}
          </div>
        </div>

        {/* Card Body with Animated Fade-In on Transition */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={project.title}
            custom={direction}
            variants={{
              enter: (dir: number) => ({
                opacity: 0,
                y: dir > 0 ? 14 : -14,
                scale: 0.985,
              }),
              center: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              },
              exit: (dir: number) => ({
                opacity: 0,
                y: dir > 0 ? -14 : 14,
                scale: 0.985,
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="relative z-10 w-full h-full flex flex-col md:flex-row"
          >
            {/* LEFT: Story Panel */}
            <div className="flex flex-col justify-between px-5 sm:px-10 md:px-12 lg:px-16 pt-16 sm:pt-20 md:pt-20 pb-6 md:pb-10 md:w-[50%] lg:w-[46%] shrink-0">
              <div>
                {/* Chapter tag */}
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className={`w-8 h-[2px] ${accent.line} rounded-full`} />
                  <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-400">
                    Chapter {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </div>

                {/* Status badge */}
                {project.status && (
                  <div className="inline-flex items-center gap-2 mb-3 bg-white/[0.04] border border-white/10 rounded-full px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-300">
                      {project.status}
                    </span>
                  </div>
                )}

                {/* Project Title */}
                <SplitTitle
                  text={project.title}
                  animKey={project.title}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[0.95] tracking-tight mb-3 sm:mb-4"
                />

                {/* Description */}
                <p className="text-zinc-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-lg mb-5 sm:mb-6">
                  {project.description}
                </p>
              </div>

              {/* Bottom: Tech stack pills + Links */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-5 sm:mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] sm:text-[10px] font-mono rounded-full px-2.5 sm:px-3 py-0.5 sm:py-1 border border-white/[0.08] bg-white/[0.03] text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 sm:gap-6">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 sm:gap-2 text-xs font-semibold text-white/80 hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      <span className="group-hover/link:underline underline-offset-4">GitHub Repository →</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      Live Deployment →
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT: Visual / Hero Media panel */}
            <div className="flex-1 relative overflow-hidden flex items-center justify-center p-3 sm:p-6 lg:p-8 pt-2 md:pt-18 min-h-[260px] sm:min-h-[320px] md:min-h-0">
              <div className="relative w-full h-[260px] sm:h-[320px] md:h-full max-h-[66vh] md:max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.8)] bg-[#0d0d10]">
                <HeroMedia project={project} />

                {/* Page indicator inside media frame - positioned bottom-right so left side of video is completely unobstructed */}
                <div className="absolute bottom-4 right-4 flex flex-col items-end gap-1 pointer-events-none z-10 bg-black/80 backdrop-blur-sm rounded px-2.5 py-1 border border-white/[0.08]">
                  <span className="text-[10px] font-mono text-zinc-300 uppercase tracking-[0.25em]">
                    Chapter {String(currentIndex + 1).padStart(2, "0")} / 0{total}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Left & Right Chevrons */}
        {currentIndex > 0 && (
          <button
            onClick={prevProject}
            aria-label="Previous Chapter"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/80 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:scale-110 transition-all cursor-pointer shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}

        {currentIndex < total - 1 && (
          <button
            onClick={nextProject}
            aria-label="Next Chapter"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/80 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white hover:scale-110 transition-all cursor-pointer shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-currentColor stroke-2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        )}

        {/* Bottom Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.08] z-30">
          <motion.div
            className={`h-full ${accent.line} transition-all duration-300`}
            style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  OTHER PROJECTS: 3-Column Row (grid-cols-3) with flat #111113 Background
// ─────────────────────────────────────────────────────────────────────────────

function OtherProjectsRow({ projects }: { projects: Project[] }) {
  return (
    <div className="relative py-16 px-6 max-w-6xl mx-auto border-t border-white/[0.06]">
      <div className="text-center mb-12">
        <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-2">
          Systems &amp; Backends
        </p>
        <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Other Engineering Projects
        </h3>
        <p className="mt-2 text-zinc-400 text-sm max-w-md mx-auto">
          Additional platforms engineered for enterprise inventory, trading simulation, and job matching.
        </p>
      </div>

      {/* 3-Column Row (grid-cols-1 md:grid-cols-3) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className="rounded-2xl border border-[#222226] bg-[#111113] p-7 flex flex-col justify-between transition-all duration-300 hover:border-white/20 hover:shadow-xl group"
          >
            <div>
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <h4 className="text-xl font-bold text-white group-hover:text-zinc-200 transition-colors">
                  {project.title}
                </h4>
                <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-400 shrink-0">
                  0{i + 1}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-400 leading-relaxed mb-6 line-clamp-4">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    GitHub Repo <ArrowRight className="w-3 h-3" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────

export default function Projects() {
  // All premier flagship projects (CareBridge AI, AstraGuard, VayuVastra, ScholarSync)
  const flagshipProjects = projects.filter((p) => p.featured && (p.video || p.title === "CareBridge AI"));
  
  // Non-video projects: BrokaZero, Shreeinsul, TalentHub (The 3 cards for the 3-column row)
  const otherProjects = projects.filter((p) => !p.video && p.title !== "CareBridge AI");

  return (
    <div id="projects" className="relative bg-black pt-16 md:pt-20 pb-16">
      {/* 
        PREMIER FEATURED STORY SHOWCASE:
        All flagship cards contained in the same interactive dev with fade-in on scroll
      */}
      <ProjectShowcase projects={flagshipProjects} />

      {/* 
        OTHER PROJECTS:
        Side-by-side 3-column row, flat #111113 surface, 1px solid #222226 border, zero neon tints!
      */}
      {otherProjects.length > 0 && <OtherProjectsRow projects={otherProjects} />}
    </div>
  );
}