"use client";

import { motion } from "motion/react";
import Image from "next/image";

const techs = [
  { src: "/images/tech/react.svg", x: -200, y: -100 },
  { src: "/images/tech/css.svg", x: -200, y: -100 },
  { src: "/images/tech/nextdotjs.svg", x: 250, y: -80 },
  { src: "/images/tech/javascript.svg", x: -300, y: 150 },
  { src: "/images/tech/tailwindcss.svg", x: 200, y: 200 },
  { src: "/images/tech/springboot.svg", x: 0, y: 300 },
    { src: "/images/tech/nodedotjs.svg", x: 150, y: -200 },
    { src: "/images/tech/python.svg", x: -150, y: 250 },
{ src: "/images/tech/html5.svg", x: 300, y: 100 },
    { src: "/images/tech/postgresql.svg", x: -250, y: -200 },
    { src: "/images/tech/docker.svg", x: 100, y: 280 },
    { src: "/images/tech/fastapi.svg", x: -100, y: -250 },
    { src: "/images/tech/firebase.svg", x: 0, y: -300 },
    { src: "/images/tech/github.svg", x: 350, y: -150 },
    { src: "/images/tech/supabase.svg", x: -350, y: 150 },
];

export default function FloatingTech() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {techs.map((tech, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 opacity-20"
          initial={{ x: tech.x, y: tech.y }}
          animate={{
            y: [tech.y, tech.y - 30, tech.y],
          }}
          transition={{
            duration: 10 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src={tech.src}
            alt="tech logo"
            width={48}
            height={48}
          />
        </motion.div>
      ))}
    </div>
  );
}
