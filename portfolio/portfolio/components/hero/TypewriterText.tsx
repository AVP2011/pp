"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const lines = [
  "I craft high-performance web interfaces with precision and motion.",
  "Frontend-focused full-stack developer building scalable products.",
  "Turning complex ideas into elegant, intuitive digital experiences.",
  "Obsessed with clean UI, smooth animations, and real-world impact."
];

export default function TypewriterText() {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">(
    "typing"
  );

  useEffect(() => {
    const currentLine = lines[lineIndex];

    if (phase === "typing") {
      if (text.length < currentLine.length) {
        const timeout = setTimeout(() => {
          setText(currentLine.slice(0, text.length + 1));
        }, 70);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setPhase("pausing");
        }, 0);
        return () => clearTimeout(timeout);
      }
    }

    if (phase === "pausing") {
      const timeout = setTimeout(() => {
        setPhase("deleting");
      }, 1200);
      return () => clearTimeout(timeout);
    }

    if (phase === "deleting") {
      if (text.length > 0) {
        const timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        // 🔑 RESET PROPERLY BEFORE NEXT LINE
        const timeout = setTimeout(() => {
          setPhase("typing");
          setLineIndex((prev) => (prev + 1) % lines.length);
        }, 0);
        return () => clearTimeout(timeout);
      }
    }
  }, [text, phase, lineIndex]);

  return (
    <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto min-h-[1.75em]">
      {text}
      <motion.span
        className="inline-block ml-1 w-[2px] h-5 bg-slate-400 align-middle"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </p>
  );
}
