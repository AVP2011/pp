"use client";

import { motion } from "motion/react";
import FloatingLogos from "@/components/visuals/FloatingLogos";
import { useEffect, useState } from "react";

/* ===== FIXED Typewriter (Hero-style, multi-line) ===== */
function TypewriterFocus({ lines }: { lines: string[] }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");

  useEffect(() => {
    const current = lines[lineIndex];

    if (phase === "typing") {
      if (text.length < current.length) {
        const t = setTimeout(() => {
          setText(current.slice(0, text.length + 1));
        }, 60);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setPhase("pause");
      }, 0);
      return () => clearTimeout(t);
    }

    if (phase === "pause") {
      const t = setTimeout(() => {
        setPhase("deleting");
      }, 1200);
      return () => clearTimeout(t);
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        const t = setTimeout(() => {
          // ✅ FIX: delete based on current text
          setText(text.slice(0, text.length - 1));
        }, 40);
        return () => clearTimeout(t);
      }
      // move to next line ONLY after full delete
      const t = setTimeout(() => {
        setLineIndex((i) => (i + 1) % lines.length);
        setPhase("typing");
      }, 0);
      return () => clearTimeout(t);
    }
  }, [text, phase, lineIndex, lines]);

  return (
    <p className="text-slate-400 text-base md:text-lg min-h-[1.75em]">
      {text}
      <span className="ml-1 inline-block h-5 w-[2px] bg-slate-400 animate-pulse" />
    </p>
  );
}

export default function GitHubStats() {
  const [gitHubStats, setGitHubStats] = useState({
    totalRepos: 0,
    followers: 0
  });

  useEffect(() => {
    const fetchGithubStats = async () => {
      try {
        const response = await fetch('https://api.github.com/users/AVP2011');
        const data = await response.json();
        setGitHubStats({
          totalRepos: data.public_repos,
          followers: data.followers
        });
      } catch (error) {
        console.error('Failed to fetch GitHub stats:', error);
      }
    };

    fetchGithubStats();
  }, []);

  return (
    <section id="github" className="relative bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Research & Architecture
          </h2>

          <TypewriterFocus
            lines={[
              "Documenting architectural decisions and system trade-offs.",
              "Maintaining detailed ML learning logs and experiment results.",
              "Exploring agentic workflows and retrieval optimizations.",
              "Bridging research papers with production-ready code."
            ]}
          />
        </motion.div>

        {/* ===== Main Grid ===== */}
        <div className="grid gap-12 grid-cols-1 md:grid-cols-2 items-start">
          {/* Floating Logos */}
          <div className="order-1 md:order-none">
            <FloatingLogos />
          </div>

          {/* ===== Focus Cards ===== */}
          <div className="order-2 grid gap-6 grid-cols-1 sm:grid-cols-2">
            {[
              {
                title: "System Design Logs",
                desc: "Technical deep-dives into distributed systems, API performance, and database schema optimizations.",
              },
              {
                title: "ML Research",
                desc: "Tracking experiments with RAG architectures, prompt engineering, and deterministic LLM validation layers.",
              },
              {
                title: "Architecture Diagrams",
                desc: "Visualizing complex data flows and agentic loops to ensure clear system communication.",
              },
              {
                title: "Open Source Contribs",
                desc: "Active engagement in tools that bridge the gap between machine learning and reliable infrastructure.",
              },
            ].map((item, i) => (
              <div
                key={i}
                tabIndex={0}
                className="
                  group rounded-xl border border-white/10 bg-white/5 p-5
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-white/20
                  hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(99,102,241,0.15)]
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-indigo-400/60
                  active:scale-[0.98]
                "
              >
                <h3 className="font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* ===== GitHub Activity Grid ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm"
        >
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-2">GitHub Activity & Metrics</h3>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Real-time contributions & growth</p>
          </div>

          {/* GitHub Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <a 
              href="https://github.com/AVP2011" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <div className="text-2xl font-bold text-indigo-400 group-hover:text-indigo-300">
                {gitHubStats.totalRepos}+
              </div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Public Repos</div>
            </a>
            
            <a 
              href="https://github.com/AVP2011?tab=followers" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <div className="text-2xl font-bold text-indigo-400 group-hover:text-indigo-300">
                {gitHubStats.followers}
              </div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Followers</div>
            </a>

            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-indigo-400">6</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Featured Projects</div>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-2xl font-bold text-indigo-400">ML+AI</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">Top Focus</div>
            </div>
          </div>

          {/* GitHub Link */}
          <div className="flex gap-4">
            <a
              href="https://github.com/AVP2011"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              View GitHub Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
