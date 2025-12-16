"use client";

import { motion } from "motion/react";
import Image from "next/image";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* ===== Video Background ===== */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/BMW.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* ===== Dark Overlay (IMPORTANT) ===== */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      {/* ===== Edge Fade (cinematic) ===== */}
      <div
        className="pointer-events-none absolute inset-0 
        bg-gradient-to-t from-black via-transparent to-black"
      />

      {/* ===== Content ===== */}
      <motion.div
        className="relative z-10 max-w-3xl px-6 text-center text-white"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Let’s work together
        </h2>

        <p className="mt-4 text-slate-300">
          Have an opportunity, project, or just want to connect?
          I’m always open to discussing new ideas.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:aryanvinaypandey20@gmail.com"
            data-cursor="hover"
            className="px-8 py-3 rounded-xl bg-white text-black font-medium
            hover:scale-105 transition-transform"
          >
            Email Me
          </a>

          <a
            href="https://github.com/AVP2011"
            target="_blank"
            data-cursor="hover"
            className="px-8 py-3 rounded-xl border border-white/20
            hover:bg-white/10 transition"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/aryan-pandey-8b7ba3341"
            target="_blank"
            data-cursor="hover"
            className="px-8 py-3 rounded-xl border border-white/20
            hover:bg-white/10 transition"
          >
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
