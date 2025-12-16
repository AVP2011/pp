"use client";

import { motion, useMotionValue } from "motion/react";
import { useEffect } from "react";

export default function AdaptiveCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Disable on mobile / touch devices
    if (
      window.innerWidth < 768 ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0
    ) {
      return;
    }

    const move = (e: MouseEvent) => {
      x.set(e.clientX - 10);
      y.set(e.clientY - 10);
    };

    const addHover = () => scale.set(2.2);
    const removeHover = () => scale.set(1);

    window.addEventListener("mousemove", move);

    const hoverElements = document.querySelectorAll("[data-cursor='hover']");
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [x, y, scale]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-9999 pointer-events-none
      h-5 w-5 rounded-full bg-white mix-blend-difference"
      style={{
        x,
        y,
        scale,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
        mass: 0.5,
      }}
    />
  );
}
