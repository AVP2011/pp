"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "GitHub", href: "#github" },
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
            className="md:hidden text-white text-lg"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {/* ===== Mobile Menu ===== */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-20 left-1/2 z-50 w-[90%] max-w-sm 
              -translate-x-1/2 rounded-2xl border border-white/10 
              bg-black/80 backdrop-blur-md p-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="flex flex-col gap-4 text-center">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-slate-300 hover:text-white transition"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
