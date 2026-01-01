"use client";

import { motion } from "motion/react";
import Image from "next/image";

const techs = [
  { src: "/images/tech/react.svg", radius: 220, size: 46, speed: 42, dir: 1, angle: 20 },
  { src: "/images/tech/css.svg", radius: 260, size: 44, speed: 48, dir: -1, angle: 75 },
  { src: "/images/tech/nextdotjs.svg", radius: 300, size: 48, speed: 55, dir: 1, angle: 140 },
  { src: "/images/tech/javascript.svg", radius: 340, size: 42, speed: 60, dir: -1, angle: 210 },
  { src: "/images/tech/tailwindcss.svg", radius: 240, size: 44, speed: 46, dir: 1, angle: 265 },
  { src: "/images/tech/springboot.svg", radius: 280, size: 46, speed: 52, dir: -1, angle: 320 },

  { src: "/images/tech/nodedotjs.svg", radius: 200, size: 40, speed: 38, dir: 1, angle: 110 },
  { src: "/images/tech/python.svg", radius: 320, size: 46, speed: 58, dir: -1, angle: 180 },
  { src: "/images/tech/html5.svg", radius: 360, size: 44, speed: 64, dir: 1, angle: 30 },
  { src: "/images/tech/postgresql.svg", radius: 260, size: 42, speed: 50, dir: -1, angle: 290 },

  { src: "/images/tech/docker.svg", radius: 300, size: 46, speed: 56, dir: 1, angle: 60 },
  { src: "/images/tech/fastapi.svg", radius: 220, size: 42, speed: 44, dir: -1, angle: 155 },
  { src: "/images/tech/firebase.svg", radius: 340, size: 44, speed: 62, dir: 1, angle: 245 },
  { src: "/images/tech/github.svg", radius: 380, size: 46, speed: 68, dir: -1, angle: 335 },
  { src: "/images/tech/supabase.svg", radius: 360, size: 44, speed: 66, dir: 1, angle: 195 },
];

export default function FloatingTech() {
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none">
      {techs.map((tech, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2"
          initial={{ rotate: tech.angle }}
          animate={{ rotate: tech.angle + tech.dir * 360 }}
          transition={{
            duration: tech.speed,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* ORBIT RADIUS */}
          <motion.div
            animate={{ x: tech.radius }}
            transition={{ duration: 0 }} // static offset
          >
            {/* WOBBLE */}
            <motion.div
              animate={{ y: [0, -12, 0, 12, 0] }}
              transition={{
                duration: 10 + (i % 5),
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="opacity-[0.24] grayscale"
            >
              <Image
                src={tech.src}
                alt="tech logo"
                width={tech.size}
                height={tech.size}
                draggable={false}
                className="drop-shadow-[0_0_14px_rgba(255,255,255,0.12)]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      ))}

      {/* Devil red edge lights */}
      <div className="absolute inset-0">
        <div className="absolute left-0 top-1/4 h-[300px] w-[120px] bg-red-600/10 blur-[140px]" />
        <div className="absolute right-0 top-1/3 h-[320px] w-[140px] bg-red-600/12 blur-[160px]" />
        <div className="absolute bottom-0 left-1/3 h-[180px] w-[320px] bg-red-600/8 blur-[140px]" />
      </div>
    </div>
  );
}
