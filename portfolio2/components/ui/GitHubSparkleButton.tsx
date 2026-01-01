"use client";

import { motion } from "motion/react";

export default function GitHubSparkleButton() {
  return (
    <motion.a
      href="https://github.com/AVP2011"
      target="_blank"
      rel="noopener noreferrer"
      className="
        relative inline-flex items-center justify-center
        px-8 py-3 rounded-xl
        bg-white text-black font-medium
        overflow-hidden
      "
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      {/* Button Text */}
      <span className="relative z-10">Visit My GitHub</span>

      {/* Glow */}
      <motion.span
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.3 }}
        className="
          absolute inset-0
          bg-gradient-to-r from-indigo-400/30 via-sky-400/30 to-purple-400/30
          blur-xl
        "
      />

      {/* Sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          variants={{
            rest: { opacity: 0, scale: 0 },
            hover: {
              opacity: 1,
              scale: 1,
              x: [0, (i - 3) * 14],
              y: [-10 - i * 6, -40 - i * 10],
            },
          }}
          transition={{
            duration: 0.6,
            delay: i * 0.05,
            ease: "easeOut",
          }}
          className="
            absolute w-1.5 h-1.5 rounded-full
            bg-white
          "
        />
      ))}
    </motion.a>
  );
}
