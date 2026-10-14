"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import SectionReveal from "@/components/ui/SectionReveal";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
//  Tech Stack Bento Data (3 Columns, Clean Senior Engineering Categorization)
// ─────────────────────────────────────────────────────────────────────────────

interface TechSkill {
  name: string;
  icon: string;
  category: string;
  description: string;
}

const BENTO_COLUMNS: {
  title: string;
  subtitle: string;
  tag: string;
  skills: TechSkill[];
}[] = [
  {
    title: "Backend & APIs",
    subtitle: "High-throughput asynchronous microservices, relational schemas & clean REST design",
    tag: "Core Systems",
    skills: [
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", category: "Language", description: "Async services, data pipelines & ML runtime" },
      { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688", category: "Framework", description: "Sub-15ms REST endpoints & Pydantic validation" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", category: "Database", description: "B-Tree indexing, complex joins & ACID transactions" },
      { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/white", category: "Language", description: "Strict typing & concurrent enterprise services" },
      { name: "Spring Boot", icon: "https://cdn.simpleicons.org/springboot/6DB33F", category: "Backend", description: "JWT RBAC, Spring Data JPA & enterprise security" },
      { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", category: "Language", description: "End-to-end type safety & full-stack cohesion" },
    ],
  },
  {
    title: "AI & RAG Pipelines",
    subtitle: "Vector retrieval, deterministic rule grounding & hybrid intelligent agent workflows",
    tag: "Production AI",
    skills: [
      { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C", category: "Deep Learning", description: "Tensors, fine-tuning & embedding compute" },
      { name: "LangChain", icon: "https://cdn.simpleicons.org/langchain/white", category: "Agentic RAG", description: "Multi-step reasoning loops & retrieval chains" },
      { name: "Hugging Face", icon: "https://cdn.simpleicons.org/huggingface/FFD21E", category: "Open Models", description: "MedGemma & local tokenizer integration" },
      { name: "FAISS", icon: "https://cdn.simpleicons.org/meta/white", category: "Vector Store", description: "Low-latency offline vector indexing & search" },
      { name: "Scikit-learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E", category: "ML / Classifiers", description: "Random Forest trust scoring & fraud classifiers" },
      { name: "Tesseract OCR", icon: "https://cdn.simpleicons.org/google/white", category: "Document Vision", description: "Pre-processing multi-page scans & clause normalization" },
    ],
  },
  {
    title: "Infra & Databases",
    subtitle: "Isolated containerization, geospatial querying, serverless backends & modern UI",
    tag: "Infra & Cloud",
    skills: [
      { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED", category: "DevOps", description: "Multi-stage builds & containerized service orchestration" },
      { name: "PostGIS", icon: "https://cdn.simpleicons.org/postgresql/4169E1", category: "Spatial GIS", description: "Geospatial queries, bounding boxes & sensor analytics" },
      { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3ECF8E", category: "BaaS / Postgres", description: "Row-Level Security (RLS) & real-time websocket sync" },
      { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white", category: "Web Framework", description: "App Router, server components & performant UI" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", category: "Styling", description: "Design systems, typography & accessible interfaces" },
      { name: "Git & GitHub", icon: "https://cdn.simpleicons.org/git/F05032", category: "VCS & CI/CD", description: "Branching strategies, action workflows & release tagging" },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
//  Tech Marquee Infinite Slider
// ─────────────────────────────────────────────────────────────────────────────
function TechMarqueeSlider() {
  const allSkills = BENTO_COLUMNS.flatMap((c) => c.skills);
  const marqueeItems = [...allSkills, ...allSkills];

  return (
    <div className="relative w-full overflow-hidden py-3 border-y border-white/[0.06] bg-[#0c0c0e]">
      {/* Side gradient Fades */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex gap-3 min-w-max">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 32 }}
          className="flex gap-3 min-w-max"
        >
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg border border-white/[0.07] bg-[#111113] hover:border-white/20 transition-all cursor-default"
            >
              <div className="relative w-4 h-4 flex-shrink-0 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={16}
                  height={16}
                  className="w-4 h-4 object-contain opacity-80"
                  unoptimized
                />
              </div>
              <span className="text-xs font-mono font-medium text-zinc-300">
                {item.name}
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-zinc-500">
                {item.category}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Stack Composition Segments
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
            <span className="text-[10px] text-zinc-400 font-mono">{seg.label}</span>
            <span className="text-[10px] text-zinc-600 font-mono">{seg.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  Live GitHub Stats & Heatmap Fetcher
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

const HEAT_COLORS = [
  "bg-white/[0.04]",
  "bg-emerald-950/70",
  "bg-emerald-800/80",
  "bg-emerald-600",
  "bg-emerald-400",
];

// ─────────────────────────────────────────────────────────────────────────────
//  Main Component: Technologies & GitHub Activity
// ─────────────────────────────────────────────────────────────────────────────
export default function OpenSource() {
  const { weeks, totalContributions, loading } = useGitHubContributions();
  const heatRef = useRef<HTMLDivElement>(null);
  const heatInView = useInView(heatRef, { once: true, margin: "-60px" });

  return (
    <section
      id="technologies"
      className="relative py-24 md:py-32 px-4 md:px-6 bg-black text-white border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ── Section Header (Solid White + Muted Slate/Zinc, Zero Neon Green) ── */}
        <SectionReveal>
          <div className="text-center mb-14">
            <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-3">
              Technical Stack &amp; Proof of Work
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
              Technologies Behind My <span className="text-zinc-500">AI Systems</span>
            </h2>

            <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              A breakdown of production technologies, microservice frameworks, AI pipelines, and continuous open source activity.
            </p>
          </div>
        </SectionReveal>

        {/* ── 3-Column Bento Grid (Crisp Dark Cards, Zero Colored Glowing Bars) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {BENTO_COLUMNS.map((col, cIdx) => (
            <SectionReveal key={col.title} delay={cIdx * 0.08} from="bottom">
              <div className="rounded-2xl border border-white/[0.07] bg-[#111113] p-6 h-full flex flex-col justify-between transition-all duration-300 hover:border-white/20">
                <div>
                  {/* Column Header */}
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {col.title}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-400">
                      {col.tag}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    {col.subtitle}
                  </p>

                  {/* Skills List in Column */}
                  <div className="space-y-2.5">
                    {col.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-start gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.1] transition-all"
                      >
                        <div className="w-7 h-7 rounded-lg bg-black/60 border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                          <Image
                            src={skill.icon}
                            alt={skill.name}
                            width={16}
                            height={16}
                            className="w-4 h-4 object-contain opacity-80"
                            unoptimized
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-zinc-200">
                              {skill.name}
                            </span>
                            <span className="text-[9px] font-mono text-zinc-500">
                              {skill.category}
                            </span>
                          </div>
                          <p className="text-[11px] text-zinc-400 leading-snug line-clamp-1 mt-0.5">
                            {skill.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>Standardized in Production</span>
                  <span className="text-zinc-400">0{col.skills.length} Tools</span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        {/* ── Marquee Infinite Slider ── */}
        <div className="mb-12 rounded-xl overflow-hidden border border-white/[0.06]">
          <TechMarqueeSlider />
        </div>

        {/* ── GitHub Heatmap & Stack Composition Grid ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Stack Merge Bar */}
          <SectionReveal from="left">
            <div className="rounded-2xl border border-white/[0.07] bg-[#111113] p-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                    Language &amp; Architecture Mix
                  </h3>
                </div>

                <StackMergeBar />

                {/* Stack detail pills */}
                <div className="mt-6 space-y-2.5">
                  {STACK_SEGMENTS.slice(0, 4).map((s) => (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                      <span className="text-xs text-zinc-300 flex-1">{s.label}</span>
                      <div className="flex-1 h-[3px] rounded-full bg-white/[0.05] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: s.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 w-8 text-right">{s.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Real Live Commit Heatmap */}
          <SectionReveal from="right">
            <div className="rounded-2xl border border-white/[0.07] bg-[#111113] p-6 h-full flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-zinc-400 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                    <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-300">
                      GitHub Activity Graph
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {loading ? "Fetching activity..." : `${totalContributions} contributions (last 12 mos)`}
                  </span>
                </div>

                {/* Contribution grid */}
                <div className="relative mt-2">
                  {!loading && (
                    <div className="hidden md:flex justify-between text-[9px] font-mono text-zinc-500 mb-2 px-1">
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
                    className="overflow-x-auto md:overflow-visible pb-2 -mx-4 px-4"
                  >
                    {loading ? (
                      <div className="h-24 flex items-center justify-center text-xs font-mono text-zinc-500 animate-pulse">
                        Loading GitHub activity...
                      </div>
                    ) : (
                      <div className="flex justify-center md:justify-start">
                        <div className="flex gap-[2px] md:gap-[3px] w-max">
                          {weeks.map((week, wi) => (
                            <div key={wi} className="flex flex-col gap-[2px] md:gap-[3px]">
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
                                    hover:ring-1 hover:ring-white/30
                                    ${HEAT_COLORS[Math.min(day.level, 4)]}
                                  `}
                                  title={`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Legend */}
                <div className="flex items-center justify-between mt-4">
                  <span className="text-[10px] text-zinc-500 font-mono">Less</span>
                  <div className="flex gap-1 items-center">
                    {HEAT_COLORS.map((c, i) => (
                      <div key={i} className={`w-[10px] h-[10px] rounded-[2px] ${c}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono">More</span>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* ── Open Source Action Banner (Clean Senior Standard) ── */}
        <SectionReveal delay={0.1}>
          <div className="relative rounded-2xl border border-white/[0.07] bg-[#111113] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-2">
                Open Source &amp; Systems Work
              </p>
              <h3 className="text-xl font-bold text-white mb-2">
                Engineering transparent, public-first architectures.
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
                Every repository has documented trade-offs, schemas, and runnable environments. From healthcare AI agents to financial portfolios, all source code is open.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href="https://github.com/AVP2011"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                </svg>
                Explore GitHub Profile →
              </a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
