"use client";

import { motion } from "motion/react";
import { ArrowRight, Database, Brain, Search, ShieldCheck, FileText, Activity } from "lucide-react";

export default function FlagshipProject() {
  const pipeline = [
    { name: "Medical Claim", icon: <FileText className="w-4 h-4" /> },
    { name: "OCR Processing", icon: <Activity className="w-4 h-4" /> },
    { name: "Clause Extraction", icon: <FileText className="w-4 h-4" /> },
    { name: "Embedding", icon: <Database className="w-4 h-4" /> },
    { name: "FAISS Retrieval", icon: <Search className="w-4 h-4" /> },
    { name: "IRDAI Grounding", icon: <ShieldCheck className="w-4 h-4" /> },
    { name: "Gemma Reasoning", icon: <Brain className="w-4 h-4" /> },
    { name: "Validation", icon: <ShieldCheck className="w-4 h-4" /> },
  ];

  const engineeringDecisions = [
    {
      title: "Why Hybrid AI + Rules?",
      desc: "LLMs alone produced hallucinations in healthcare compliance tasks. Deterministic IRDAI-based validation layer enforces rule conformance, improving explainability and trustworthiness for regulatory review."
    },
    {
      title: "Why FAISS over ChromaDB?",
      desc: "Needed offline vector retrieval with low memory footprint for local deployment. FAISS offers fast similarity search and efficient indexing without external dependencies."
    },
    {
      title: "Why OCR Preprocessing?",
      desc: "Insurance documents contain scanned PDFs with inconsistent formatting. OCR normalization improved retrieval consistency by 40%+ before embedding generation."
    },
  ];

  const metrics = [
    { label: "Policy Clauses Indexed", value: "1500+" },
    { label: "Retrieval Latency", value: "<400ms" },
    { label: "OCR Accuracy", value: "94%" },
    { label: "Validation Rules", value: "150+" },
  ];

  return (
    <section id="flagship" className="relative py-24 px-6 bg-black border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* ===== Top Section: Overview + Pipeline ===== */}
        <div className="flex flex-col md:flex-row gap-12 mb-16">
          {/* Content Side */}
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-[0.3em] text-indigo-400 font-bold mb-4">
              Systems Spotlight
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
              CareBridge AI
            </h2>
            <p className="text-base text-slate-400 mb-8 leading-relaxed max-w-xl">
              An agentic AI system for insurance claim analysis. Hybrid AI + rules architecture validates multi-page medical claims against IRDAI compliance standards with explainable risk insights.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {["Agentic RAG", "Python", "MedGemma", "FAISS", "FastAPI"].map((t) => (
                <span key={t} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-slate-400 text-[10px] font-mono whitespace-nowrap">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">
               <a 
                href="https://github.com/AVP2011/CareBridge_AI" 
                target="_blank"
                className="text-white text-xs font-semibold underline underline-offset-4 hover:text-indigo-400 transition-colors"
              >
                GitHub Repository →
              </a>
               <a 
                href="https://github.com/AVP2011/CareBridge_AI#system-design" 
                target="_blank"
                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-[10px] uppercase tracking-wider font-semibold hover:bg-white/10 transition-all opacity-50 hover:opacity-100"
              >
                System Design
               </a>
            </div>
          </div>

          {/* Compact visual Side */}
          <div className="flex-1 bg-white/[0.02] border border-white/5 rounded-2xl p-6 backdrop-blur-sm">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">
               Execution Pipeline
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {pipeline.map((step, i) => (
                <div key={i} className="flex flex-col items-center p-3 rounded-xl bg-white/5 border border-white/5 group hover:border-indigo-500/30 transition-all">
                  <div className="text-indigo-400 mb-2 group-hover:scale-110 transition-transform">
                    {step.icon}
                  </div>
                  <div className="text-[9px] text-white/60 font-medium text-center leading-tight truncate w-full">
                    {step.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== System Metrics ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {metrics.map((m, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="text-2xl font-bold text-indigo-400">{m.value}</div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{m.label}</div>
            </div>
          ))}
        </motion.div>

        {/* ===== Engineering Decisions ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/[0.01] border border-white/5 rounded-2xl p-8"
        >
          <h3 className="text-xl font-bold text-white mb-8">Engineering Decisions</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {engineeringDecisions.map((dec, i) => (
              <div key={i} className="space-y-2">
                <h4 className="font-semibold text-white text-sm">{dec.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{dec.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
