"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState } from "react";

export default function About() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-full h-[420px] cursor-zoom-in overflow-hidden"
          onClick={() => setOpen(true)}
        >
          {/* Gradient fade */}
          <div
            className="absolute inset-0 z-10
          bg-gradient-to-r from-black via-black/70 to-transparent"
          />

          {/* Image */}
          <Image
            src="/images/m.jpg"
            alt="Aryan Pandey"
            fill
            className="object-cover object-top"
          />
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>

          <p className="mt-6 text-slate-300 leading-relaxed">
            I’m Aryan Pandey, a frontend developer focused on building modern,
            performant, and visually refined web interfaces.
          </p>

          <p className="mt-4 text-slate-300 leading-relaxed">
            I enjoy working with React, Next.js, and motion-driven UI, with
            attention to performance and detail.
          </p>
        </motion.div>
      </div>

      {/* 🔍 Lightbox Modal */}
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
}
