"use client";

import { motion } from "motion/react";
import { label } from "motion/react-client";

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
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 z-50 w-[90%] max-w-5xl 
      -translate-x-1/2 rounded-2xl border border-white/10 
      bg-black/50 backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo / Name */}
        <a
          href="#home"
          data-cursor="hover"
          className="font-semibold text-white"
        >
          Aryan
        </a>

        {/* Links */}
        <div className="flex gap-6 text-sm text-slate-300">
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
      </div>
    </motion.nav>
  );
}
