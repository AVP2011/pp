"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import SectionReveal from "@/components/ui/SectionReveal";

export default function About() {
  const [open, setOpen] = useState(false);
  const highlights = [
    "⚡ Full Stack Engineering",
    "⚡ ML / AI Integration",
    "🧩 Real-world project experience",
    "🎯 Detail & performance focused",
    "🚀 Comfortable with modern stacks",
  ];


  return (
    <section
      id="about"
      className="relative py-32 px-6 bg-black text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid gap-16 md:grid-cols-2 items-center">
        {/* ===== Image Side ===== */}
        <SectionReveal from="left">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[500px] cursor-zoom-in overflow-hidden rounded-3xl group"
          onClick={() => setOpen(true)}
        >
          {/* Gradient fade */}
          <div
            className="absolute inset-0 z-10
            bg-gradient-to-tr from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"
          />

          {/* Caption */}
          <div className="absolute bottom-6 left-6 z-20">
             <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2">Systems Specialist</div>
             <div className="text-sm font-medium text-white/90">Aryan Pandey</div>
          </div>

          {/* Image */}
          <Image
            src="/images/m.jpg"
            alt="Aryan Pandey"
            fill
            className="object-cover object-top"
            priority
          />
        </motion.div>
        </SectionReveal>

        {/* ===== Text Side ===== */}
        <SectionReveal from="right">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>

          <p className="mt-6 text-slate-300 leading-relaxed">
            I'm Aryan, a <span className="text-white font-medium">backend-focused AI systems developer</span> building retrieval pipelines and intelligent infrastructure. Currently exploring production-grade ML systems for healthcare and governance domains.
          </p>

          <p className="mt-4 text-slate-300 leading-relaxed">
            Interested in: RAG architectures, FastAPI design patterns, vector search optimization, document intelligence, explainable AI pipelines, and bridging the gap between research and production systems.
          </p>

          <p className="mt-4 text-slate-300 leading-relaxed">
            Outside of code: I approach systems thinking like infrastructure design—asking why, testing edge cases, and prioritizing reliability over speed. Passionate about open source and continuous learning.
          </p>

          {/* ===== Sliding Highlights (Recruiter Scan Zone) ===== */}
          <div className="mt-6 h-8 overflow-hidden text-sm text-slate-300">
            <AnimatedHighlights />
          </div>


          {/* Current Focus */}
          <p className="mt-6 text-sm text-slate-400">
            Shipping production systems. Building with purpose. Continuous learning.
          </p>
        </motion.div>
        </SectionReveal>
      </div>

      {/* ===== Lightbox Modal ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black/80
            flex items-center justify-center p-6 cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/images/m.jpg"
                alt="Aryan Pandey full view"
                width={600}
                height={800}
                className="rounded-xl object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
  function AnimatedHighlights() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % highlights.length);
      }, 2000);

      return () => clearInterval(interval);
    }, []);

    return (
      <div className="relative h-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center"
          >
            {highlights[index]}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

}
