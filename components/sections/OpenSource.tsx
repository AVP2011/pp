"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import SectionReveal from "@/components/ui/SectionReveal";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
//  Tech Stack Pyramid & Ecosystem Data
// ─────────────────────────────────────────────────────────────────────────────
interface TechItem {
  name: string;
  icon: string;
  level: string;
  desc: string;
  color: string;
}

const TECH_STACK_PYRAMID: {
  tier: string;
  subtitle: string;
  badge: string;
  accent: string;
  glow: string;
  border: string;
  items: TechItem[];
}[] = [
  {
    tier: "Tier 1: AI Systems & Neural Frameworks",
    subtitle: "Apex Machine Intelligence & Agentic RAG Architectures",
    badge: "AI Core",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    border: "border-amber-500/30",
    glow: "rgba(245, 158, 11, 0.15)",
    items: [
      { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C", level: "Deep Learning", desc: "Embeddings & Model Fine-Tuning", color: "#EE4C2C" },
      { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688", level: "Async Microservices", desc: "Low-Latency REST Inference", color: "#009688" },
      { name: "LangChain", icon: "https://cdn.simpleicons.org/langchain/1C3C3C", level: "Agentic RAG", desc: "Multi-Agent Workflow Pipelines", color: "#38bdf8" },
      { name: "Hugging Face", icon: "https://cdn.simpleicons.org/huggingface/FFD21E", level: "Open Models", desc: "Gemma & LLM Tokenizers", color: "#FFD21E" },
    ],
  },
  {
    tier: "Tier 2: Backend Architecture & Core Languages",
    subtitle: "Enterprise Backends, Spatial GIS & Relational Databases",
    badge: "Core Systems",
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    border: "border-blue-500/30",
    glow: "rgba(59, 130, 246, 0.15)",
    items: [
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", level: "Primary Tech", desc: "AI Pipelines & Numerical Compute", color: "#3776AB" },
      { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", level: "Full-Stack", desc: "Strict Type Safety & App Architectures", color: "#3178C6" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", level: "Relational DB", desc: "Complex Indexing & PostGIS", color: "#4169E1" },
      { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/white", level: "Enterprise", desc: "Robust Spring Services", color: "#f87171" },
      { name: "Spring Boot", icon: "https://cdn.simpleicons.org/springboot/6DB33F", level: "Enterprise Backend", desc: "JWT RBAC & Microservices", color: "#6DB33F" },
    ],
  },
  {
    tier: "Tier 3: Cloud Infrastructure & UI Engineering",
    subtitle: "Production Deployment, Serverless Sync & High-Fidelity UI",
    badge: "Infra & Web",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    border: "border-emerald-500/30",
    glow: "rgba(16, 185, 129, 0.15)",
    items: [
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED", level: "Containerization", desc: "Isolated Microservice Builds", color: "#2496ED" },
      { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3ECF8E", level: "Serverless BaaS", desc: "Postgres RLS & Real-Time Sync", color: "#3ECF8E" },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white", level: "React Framework", desc: "App Router, SSR & Dynamic Web", color: "#ffffff" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", level: "Design Systems", desc: "Modern Responsive Utility Styling", color: "#06B6D4" },
      { name: "Git & GitHub", icon: "https://cdn.simpleicons.org/git/F05032", level: "Version Control", desc: "Branching, CI/CD & Public Builds", color: "#F05032" },
      { name: "PostGIS", icon: "https://cdn.simpleicons.org/postgresql/4169E1", level: "Spatial Indexing", desc: "Geospatial Queries & Sensor Data", color: "#38bdf8" },
    ],
  },
];

const ALL_TECH_SLIDER = [
  ...TECH_STACK_PYRAMID[0].items,
  ...TECH_STACK_PYRAMID[1].items,
  ...TECH_STACK_PYRAMID[2].items,
];

// ─────────────────────────────────────────────────────────────────────────────
//  Tech Marquee Infinite Slider
// ─────────────────────────────────────────────────────────────────────────────
function TechMarqueeSlider() {
  const marqueeItems = [...ALL_TECH_SLIDER, ...ALL_TECH_SLIDER, ...ALL_TECH_SLIDER];

  return (
    <div className="relative w-full overflow-hidden py-4 border-y border-white/8 bg-white/[0.01]">
      {/* Side gradient Fades */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      {/* Row 1: Leftward Slider */}
      <div className="flex gap-4 min-w-max mb-3">
        <motion.div
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex gap-4 min-w-max"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-white/8 bg-[#0e0e0e] hover:border-white/20 hover:bg-[#141414] transition-all group cursor-default"
            >
              <div className="relative w-5 h-5 flex-shrink-0 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain filter drop-shadow group-hover:scale-110 transition-transform"
                  unoptimized
                />
              </div>
              <span className="text-xs font-mono font-medium text-slate-300 group-hover:text-white transition-colors">
                {item.name}
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-500">
                {item.level}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Tech Pyramid Hierarchy Component
// ─────────────────────────────────────────────────────────────────────────────
function TechPyramid() {
  const [activeItem, setActiveItem] = useState<TechItem | null>(null);

  return (
    <div className="space-y-6">
      {TECH_STACK_PYRAMID.map((tier, tIdx) => (
        <SectionReveal key={tier.tier} delay={tIdx * 0.08} from={tIdx % 2 === 0 ? "left" : "right"}>
          <div className={`relative rounded-2xl border ${tier.border} bg-gradient-to-r ${tier.accent} p-5 md:p-6 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]`}>
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 border border-white/10">
                  {tier.badge}
                </span>
                <h3 className="text-sm md:text-base font-bold text-white mt-1.5">
                  {tier.tier}
                </h3>
              </div>
              <p className="text-[11px] font-mono text-slate-400">
                {tier.subtitle}
              </p>
            </div>

            {/* Grid of Tech Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {tier.items.map((tech) => {
                const isActive = activeItem?.name === tech.name;
                return (
                  <motion.div
                    key={tech.name}
                    onMouseEnter={() => setActiveItem(tech)}
                    onMouseLeave={() => setActiveItem(null)}
                    whileHover={{ scale: 1.04, y: -2 }}
                    className={`relative flex flex-col items-center justify-center p-3.5 rounded-xl border transition-all cursor-pointer text-center
                      ${isActive ? "border-white/30 bg-white/10 shadow-lg" : "border-white/8 bg-[#090909]/80 hover:border-white/20 hover:bg-[#111]"}`}
                  >
                    <div className="w-8 h-8 mb-2 flex items-center justify-center relative">
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain drop-shadow"
                        unoptimized
                      />
                    </div>
                    <span className="text-xs font-semibold text-white tracking-tight leading-tight">
                      {tech.name}
                    </span>
                    <span className="text-[9px] font-mono text-slate-500 mt-1 line-clamp-1">
                      {tech.level}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </SectionReveal>
      ))}

      {/* Interactive Tooltip Card on Hover */}
      {activeItem && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-white/15 bg-[#121212] p-4 flex items-center gap-4 max-w-xl mx-auto shadow-2xl"
        >
          <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
            <Image src={activeItem.icon} alt={activeItem.name} width={24} height={24} className="w-6 h-6 object-contain" unoptimized />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white">{activeItem.name}</h4>
              <span className="text-[10px] font-mono text-[#39d353] bg-[#39d353]/10 px-2 py-0.5 rounded">
                {activeItem.level}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{activeItem.desc}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Tech stack merge bar
// ─────────────────────────────────────────────────────────────────────────────
const STACK_SEGMENTS = [
  { label: "Python", pct: 42, color: "#3572A5" },
  { label: "TypeScript", pct: 28, color: "#2b7489" },
  { label: "Java", pct: 14, color: "#b07219" },
  { label: "SQL / PostGIS", pct: 10, color: "#e38c00" },
  { label: "Other", pct: 6, color: "#555" },
];

function StackMergeBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref}>
      {/* Segmented bar */}
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/5 mb-4">
        {STACK_SEGMENTS.map((seg, i) => (
          <motion.div
            key={seg.label}
            initial={{ width: 0 }}
            animate={inView ? { width: `${seg.pct}%` } : { width: 0 }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ backgroundColor: seg.color }}
            className="h-full"
          />
        ))}
      </div>
      {/* Legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {STACK_SEGMENTS.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="text-[10px] text-slate-500 font-mono">{seg.label}</span>
            <span className="text-[10px] text-slate-600 font-mono">{seg.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Live GitHub stats & contributions fetcher
// ─────────────────────────────────────────────────────────────────────────────
interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

function useGitHubContributions() {
  const [data, setData] = useState<{
    weeks: ContributionDay[][];
    totalContributions: number;
    loading: boolean;
    error: boolean;
  }>({
    weeks: [],
    totalContributions: 0,
    loading: true,
    error: false,
  });

  useEffect(() => {
    fetch("https://github-contributions-api.jogruber.de/v4/AVP2011?y=last")
      .then((r) => r.json())
      .then((res) => {
        if (res && Array.isArray(res.contributions)) {
          const contribs: ContributionDay[] = res.contributions;
          const total = contribs.reduce((acc, curr) => acc + curr.count, 0);

          const weeks: ContributionDay[][] = [];
          for (let i = 0; i < contribs.length; i += 7) {
            weeks.push(contribs.slice(i, i + 7));
          }

          setData({
            weeks: weeks.slice(-52),
            totalContributions: total,
            loading: false,
            error: false,
          });
        }
      })
      .catch((err) => {
        console.error("Failed to fetch GitHub contributions:", err);
        setData((prev) => ({ ...prev, loading: false, error: true }));
      });
  }, []);

  return data;
}

function useGitHubStats() {
  const [stats, setStats] = useState({ repos: "—", followers: "—", stars: "10+" });

  useEffect(() => {
    fetch("https://api.github.com/users/AVP2011")
      .then((r) => r.json())
      .then((d) => {
        setStats({
          repos: String(d.public_repos ?? "—"),
          followers: String(d.followers ?? "—"),
          stars: "10+",
        });
      })
      .catch(() => {});
  }, []);

  return stats;
}

const HEAT_COLORS = [
  "bg-white/5",
  "bg-[#0e4429]",
  "bg-[#006d32]",
  "bg-[#26a641]",
  "bg-[#39d353]",
];

// ─────────────────────────────────────────────────────────────────────────────
//  Main Component
// ─────────────────────────────────────────────────────────────────────────────
export default function OpenSource() {
  const stats = useGitHubStats();
  const { weeks, totalContributions, loading } = useGitHubContributions();
  const heatRef = useRef<HTMLDivElement>(null);
  const heatInView = useInView(heatRef, { once: true, margin: "-60px" });

  const quickStats = [
    { label: "Public Repos", value: stats.repos, suffix: "" },
    { label: "GitHub Followers", value: stats.followers, suffix: "" },
    { label: "Yearly Contributions", value: loading ? "160+" : String(totalContributions), suffix: "" },
    { label: "Core Stack Technologies", value: "15", suffix: "+" },
  ];

  return (
    <section
      id="opensource"
      className="relative py-24 md:py-32 px-4 md:px-6 bg-black text-white overflow-hidden"
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* ── Section Header ── */}
       <SectionReveal>
  <div className="text-center mb-12">
    <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-slate-600 mb-4">
      ENGINEERING ECOSYSTEM
    </p>

    <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
      Technologies Behind My{" "}
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39d353] to-emerald-400">
        AI Systems
      </span>
    </h2>

    <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
      A curated overview of the languages, frameworks, AI tooling, cloud technologies,
      and engineering practices I use to design, build, deploy, and scale
      production-grade software and intelligent systems.
    </p>
  </div>
</SectionReveal>

        {/* ── Marquee Infinite Slider ── */}
        <div className="mb-14">
          <TechMarqueeSlider />
        </div>

        {/* ── Quick Stats Strip ── */}
        <SectionReveal delay={0.05}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
            {quickStats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/8 bg-white/[0.02] p-4 text-center hover:border-white/15 hover:bg-white/[0.04] transition-all"
              >
                <div className="text-2xl md:text-3xl font-bold text-[#39d353] mb-1">
                  {s.value}{s.suffix}
                </div>
                <div className="text-[10px] text-slate-600 uppercase tracking-widest font-mono">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        {/* ── Tech Stack Pyramid Hierarchy ── */}
        <div className="mb-16">
          <SectionReveal>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                Architectural Tech Stack
              </h3>
              <span className="text-[10px] font-mono text-slate-600">
              </span>
            </div>
          </SectionReveal>

          <TechPyramid />
        </div>

        {/* ── Stack Merge + Commit Heatmap ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* Stack Merge Bar */}
          <SectionReveal from="left">
            <div className="rounded-2xl border border-white/8 bg-[#0d0d0d] p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  {/* Gear icon */}
                  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
                    Stack Composition
                  </h3>
                </div>

                <StackMergeBar />

                {/* Stack detail pills */}
                <div className="mt-6 space-y-2.5">
                  {STACK_SEGMENTS.slice(0, 4).map((s) => (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                      <span className="text-xs text-slate-400 flex-1">{s.label}</span>
                      <div className="flex-1 h-[3px] rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: s.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-slate-600 w-8 text-right">{s.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Real Live Commit Heatmap */}
          <SectionReveal from="right">
            <div className="rounded-2xl border border-white/8 bg-[#0d0d0d] p-6 h-full flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-[#39d353] fill-current" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                    <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
                      Live GitHub Contributions
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-[#39d353]">
                    {loading ? "Fetching live..." : `${totalContributions} commits (1y)`}
                  </span>
                </div>

               {/* Real GitHub contribution grid */}
<div className="relative mt-2">
  {/* Mobile fade indicators */}
  <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-6 bg-gradient-to-r from-[#0d0d0d] to-transparent md:hidden" />
  <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-6 bg-gradient-to-l from-[#0d0d0d] to-transparent md:hidden" />

  {/* Month labels */}
  {!loading && (
    <div className="hidden md:flex justify-between text-[9px] font-mono text-slate-600 mb-2 px-1">
      <span>Jan</span>
      <span>Mar</span>
      <span>May</span>
      <span>Jul</span>
      <span>Sep</span>
      <span>Nov</span>
    </div>
  )}

  <div
    ref={heatRef}
    className="
      overflow-x-auto
      md:overflow-visible
      scrollbar-thin
      scrollbar-thumb-white/10
      scrollbar-track-transparent
      pb-2
      -mx-4
      px-4
    "
  >
    {loading ? (
      <div className="h-24 flex items-center justify-center text-xs font-mono text-slate-500 animate-pulse">
        Loading GitHub activity...
      </div>
    ) : (
      <div className="flex justify-center md:justify-start">
        <div className="flex gap-[2px] md:gap-[3px] w-max">
          {weeks.map((week, wi) => (
            <div
              key={wi}
              className="flex flex-col gap-[2px] md:gap-[3px]"
            >
              {week.map((day, di) => (
                <motion.div
                  key={day.date || di}
                  initial={{ opacity: 0, scale: 0.35 }}
                  animate={heatInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.22,
                    delay: (wi * 7 + di) * 0.0015,
                    ease: "easeOut",
                  }}
                  className={`
                    rounded-[2px]
                    w-[6px] h-[6px]
                    sm:w-[7px] sm:h-[7px]
                    md:w-[10px] md:h-[10px]
                    transition-all duration-200
                    hover:scale-125
                    hover:ring-1
                    hover:ring-white/30
                    ${HEAT_COLORS[Math.min(day.level, 4)]}
                  `}
                  title={`${day.date}: ${day.count} contribution${
                    day.count === 1 ? "" : "s"
                  }`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
  </div>

  {/* Mobile hint */}
  <p className="mt-2 text-center text-[10px] font-mono text-slate-600 md:hidden">
    ← Swipe horizontally to explore activity →
  </p>
</div>

              {/* Legend */}
              <div className="flex items-center justify-between mt-4">
                <span className="text-[10px] text-slate-600 font-mono">Less</span>
                <div className="flex gap-1 items-center">
                  {HEAT_COLORS.map((c, i) => (
                    <div key={i} className={`w-[10px] h-[10px] rounded-[2px] ${c}`} />
                  ))}
                </div>
                <span className="text-[10px] text-slate-600 font-mono">More</span>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* ── Open Source Mission CTA ── */}
        <SectionReveal delay={0.1}>
          <div className="relative rounded-2xl border border-white/8 bg-[#0d0d0d] overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[1px] bg-gradient-to-r from-transparent via-[#39d353]/50 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[80px] bg-[#39d353]/5 blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-8">
              <div className="flex-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#39d353]/70 mb-3">Open Source Mission</p>
                <h3 className="text-xl font-bold text-white mb-2">
                  Building systems that help developers ship faster.
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xl">
                  Every repo is public, every decision is documented. From ML pipelines to enterprise backends — the code is always open, the architecture thinking is always explicit.
                </p>
              </div>
              <div className="flex-shrink-0 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://github.com/AVP2011"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#39d353]/10 border border-[#39d353]/20 text-[#39d353] text-xs font-semibold
                    hover:bg-[#39d353]/20 hover:border-[#39d353]/40 transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                  View All Repos
                </a>
              </div>
            </div>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}
