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
            What I Enjoy Building
          </h2>

          <TypewriterFocus
            lines={[
              "Modern frontend experiences with attention to detail.",
              "Clean UI with motion, performance, and usability in mind.",
              "Full-stack foundations built through real projects.",
              "Learning by shipping, iterating, and refining products."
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
                title: "Frontend Engineering",
                desc: "Responsive, accessible interfaces using React, Next.js, and Tailwind CSS.",
              },
              {
                title: "ML & AI Integration",
                desc: "Training and deploying ML models (Random Forest, scikit-learn) into production APIs with explainable, structured outputs.",
              },
              {
                title: "Full-Stack Systems",
                desc: "REST APIs, JWT authentication, PostgreSQL, and database-backed applications built for scale.",
              },
              {
                title: "Real-World Problem Solving",
                desc: "From civic-tech platforms to trust-scoring engines — I build things that solve actual problems, not just demos.",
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
      </div>
    </section>
  );
}
