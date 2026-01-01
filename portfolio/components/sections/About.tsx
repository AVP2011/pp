"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function About() {
  const [open, setOpen] = useState(false);
  const highlights = [
  "⚡ Frontend-first mindset",
  "🧩 Real-world project experience",
  "🎯 Detail & performance focused",
  "🚀 Comfortable with modern stacks",
];


  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2 items-center">
        {/* ===== Image Side ===== */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[420px] cursor-zoom-in overflow-hidden rounded-2xl"
          onClick={() => setOpen(true)}
        >
          {/* Gradient fade */}
          <div
            className="absolute inset-0 z-10
            bg-gradient-to-r from-black via-black/70 to-transparent"
          />

          {/* Caption */}
          <div className="absolute bottom-4 left-4 z-20 text-xs text-white/80">
            Building interfaces with intention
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

        {/* ===== Text Side ===== */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>

          <p className="mt-6 text-slate-300 leading-relaxed">
            I’m Aryan Pandey, a frontend developer who enjoys turning complex
            ideas into clean, scalable, and intuitive user interfaces.
          </p>

          <p className="mt-4 text-slate-300 leading-relaxed">
            I’ve worked on real-world projects using React and Next.js, focusing
            on performance, accessibility, and motion-driven UI that feels
            polished and purposeful.
          </p>

          <p className="mt-4 text-slate-300 leading-relaxed">
            I care deeply about code quality, attention to detail, and building
            interfaces that not only look good but are easy to maintain and
            scale within a team.
          </p>

         {/* ===== Sliding Highlights (Recruiter Scan Zone) ===== */}
<div className="mt-6 h-8 overflow-hidden text-sm text-slate-300">
  <AnimatedHighlights />
</div>


          {/* Current Focus */}
          <p className="mt-6 text-sm text-slate-400">
            Currently focused on frontend development with Next.js and
            motion-driven user interfaces.
          </p>
        </motion.div>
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
