"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function AdaptiveCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [scale, setScale] = useState(1);
  const [clicked, setClicked] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (isTouch) return;

    const move = (e: MouseEvent) => {
      setVisible(true);
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    const addHover = () => setScale(2.2);
    const removeHover = () => setScale(1);

    const click = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 150);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", click);

    const hoverElements = document.querySelectorAll("[data-cursor='hover']");
    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", click);
      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, []);

  return (
    <>
      {/* ===== Outer Ring ===== */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none
        rounded-full border border-white/40"
        animate={{
          x: position.x - 18,
          y: position.y - 18,
          scale: clicked ? scale * 1.4 : scale,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 20,
        }}
        style={{
          width: 36,
          height: 36,
        }}
      />

      {/* ===== Core Dot ===== */}
      <motion.div
        className="custom-cursor fixed top-0 left-0 z-[9999] pointer-events-none
        h-2.5 w-2.5 rounded-full bg-white mix-blend-difference"
        animate={{
          x: position.x - 5,
          y: position.y - 5,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
        }}
      />
    </>
  );
}
