"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function AdaptiveCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Disable only on real touch devices
    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouch) return;

    const move = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - 10,
        y: e.clientY - 10,
      });
    };

    const addHover = () => setScale(2.2);
    const removeHover = () => setScale(1);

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
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none
      h-5 w-5 rounded-full bg-white mix-blend-difference"
      animate={{
        x: position.x,
        y: position.y,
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
