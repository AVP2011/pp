"use client";

import { motion } from "motion/react";
import Image from "next/image";

const logos = [
  { src: "/icons/react.svg", alt: "React" },
  { src: "/icons/nextdotjs.svg", alt: "Next.js" },
  { src: "/icons/javascript.svg", alt: "JavaScript" },
  { src: "/icons/html5.svg", alt: "HTML5" },
  { src: "/icons/css.svg", alt: "CSS3" },
  { src: "/icons/tailwindcss.svg", alt: "Tailwind CSS" },
  { src: "/icons/github.svg", alt: "GitHub" },
  { src: "/icons/nodedotjs.svg", alt: "Node.js" },
  { src: "/icons/fastapi.svg", alt: "FastAPI" },
  { src: "/icons/springboot.svg", alt: "Spring Boot" },
  { src: "/icons/firebase.svg", alt: "Firebase" },
  { src: "/icons/supabase.svg", alt: "Supabase" },
  { src: "/icons/postgresql.svg", alt: "PostgreSQL" },
  { src: "/icons/python.svg", alt: "Python" },
  { src: "/icons/docker.svg", alt: "Docker" },
  { src: "/icons/dotenv.svg", alt: "dotenv" },
  { alt: "scikit-learn", text: "scikit-learn" },
  { alt: "pandas", text: "pandas" },
  { alt: "NumPy", text: "NumPy" },
];

export default function FloatingLogos() {
  return (
    <div className="relative h-[380px] w-full flex items-center justify-center">
      {logos.map((logo, index) => {
        const angle = (360 / logos.length) * index;

        return (
          /* OUTER ROTATION LAYER */
          <motion.div
            key={logo.alt}
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{
              duration: 90,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {/* POSITION LAYER (STATIC) */}
            <div
              style={{
                transform: `rotate(${angle}deg) translate(160px) rotate(-${angle}deg)`,
              }}
            >
              {/* FLOAT LAYER */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5 + (index % 4),
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`h-10 opacity-80 hover:opacity-100 transition flex items-center justify-center ${logo.text ? "px-3 py-1 bg-white/10 rounded-full border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)]" : "w-10"
                  }`}
              >
                {logo.text ? (
                  <span className="text-white text-xs font-mono font-medium whitespace-nowrap">{logo.text}</span>
                ) : (
                  <Image
                    src={logo.src!}
                    alt={logo.alt}
                    width={40}
                    height={40}
                    className="invert"
                  />
                )}
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
