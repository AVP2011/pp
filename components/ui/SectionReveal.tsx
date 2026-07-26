"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Which edge the reveal sweeps from: "left" | "right" | "bottom" (default) */
  from?: "left" | "right" | "bottom";
  /** Delay in seconds */
  delay?: number;
}

/**
 * Gear-style scroll-driven entrance wrapper.
 *
 * Combines:
 *  1. A rotational "tick" (like a gear tooth engaging) on the X or Y axis
 *  2. A slight slide-in from the chosen edge
 *  3. A spring-physics settle so it feels mechanical & precise, not floaty
 */
export default function SectionReveal({
  children,
  className = "",
  from = "bottom",
  delay = 0,
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });

  const variants = {
    hidden: {
      opacity: 0,
      ...(from === "bottom" && { y: 48, rotateX: 8, scale: 0.97 }),
      ...(from === "left"   && { x: -56, rotateY: -10, scale: 0.96 }),
      ...(from === "right"  && { x:  56, rotateY:  10, scale: 0.96 }),
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: {
        delay,
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // exponential out
        opacity: { duration: 0.45, delay },
      },
    },
  };

  return (
    <div
      ref={ref}
      style={{ perspective: "1200px" }}
      className={className}
    >
      <motion.div
        variants={variants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        style={{ transformOrigin: from === "bottom" ? "center top" : "center center" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
