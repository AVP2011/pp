"use client";

import { motion } from "motion/react";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Learning() {
  const learningAreas = [
    {
      category: "ML Fundamentals",
      items: ["PyTorch basics", "Transformer architectures", "Attention mechanisms", "Model optimization"]
    },
    {
      category: "Retrieval Systems",
      items: ["Vector search algorithms", "Embedding evaluation", "Retrieval-augmented generation", "Semantic search"]
    },
    {
      category: "Production AI",
      items: ["ML system design", "Model serving", "Inference optimization", "A/B testing frameworks"]
    },
    {
      category: "Domain Knowledge",
      items: ["Medical document intelligence", "Healthcare NLP", "Regulatory compliance patterns", "Explainable AI"]
    }
  ];

  return (
    <section
      id="learning"
      className="relative py-28 px-6 bg-black text-white border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Currently Exploring</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm">
            Growth trajectory. Building depth in ML systems, retrieval pipelines, and production infrastructure for AI applications.
          </p>
        </motion.div>

        {/* Learning Grid */}
        <SectionReveal from="bottom">
        <div className="grid md:grid-cols-2 gap-8">
          {learningAreas.map((area, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.05] transition"
            >
              <h3 className="text-lg font-semibold text-white mb-4">{area.category}</h3>
              <ul className="space-y-2">
                {area.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-indigo-400 mt-1">→</span>
                    <span className="text-sm text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        </SectionReveal>

        {/* Context */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.32 }}
          className="mt-16 text-center text-sm text-slate-400 max-w-2xl mx-auto"
        >
          Transitioning from full stack web development to ML systems engineering. Treating ML like infrastructure reliability, scalability, and production readiness first.
        </motion.p>
      </div>
    </section>
  );
}
