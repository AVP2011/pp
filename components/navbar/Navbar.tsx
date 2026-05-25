"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Flagship", href: "#flagship" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#github" },
  { label: "Background", href: "#experience" },
  { label: "Open Source", href: "#opensource" },
  { label: "Resume", href: "/resume/aryanresume.pdf" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== Floating Navbar ===== */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-4 left-1/2 z-50 w-[90%] max-w-5xl 
        -translate-x-1/2 rounded-2xl border border-white/10 
        bg-black/50 backdrop-blur-md"
      >
        <div className="flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <a
            href="#hero"
            data-cursor="hover"
            className="font-semibold text-white"
          >
            Aryan
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 text-sm text-slate-300">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                className="hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white text-xl"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {/* ===== Rayo-style Mobile Menu ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-2xl"
            >
              ✕
            </button>

            {/* Menu Items */}
            <motion.div
              className="h-full flex flex-col items-center justify-center gap-8"
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              exit={{ y: 40 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="text-3xl font-medium tracking-wide"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
