"use client";

import { motion } from "motion/react";
import { experience } from "@/data/experience";
import { Briefcase, Trophy, Cpu } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 bg-black text-white"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Professional Journey</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm">
            Building software systems and interactive AI agents. Combining professional projects with hackathons and enterprise scaling simulations.
          </p>
        </motion.div>

        {/* Timeline */}
        <SectionReveal from="left">
        <div className="relative border-l border-white/10 pl-8 sm:pl-10 space-y-12 ml-3 sm:ml-4">
          {experience.map((item, index) => {
            // Pick icon based on type
            let Icon = Briefcase;
            let iconColor = "text-blue-400 border-blue-400/30 bg-blue-950/20";
            if (item.type === "hackathon") {
              Icon = Trophy;
              iconColor = "text-yellow-400 border-yellow-400/40 bg-yellow-950/20";
            } else if (item.type === "simulation") {
              Icon = Cpu;
              iconColor = "text-indigo-400 border-indigo-400/30 bg-indigo-950/20";
            }

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative"
              >
                {/* Icon Wrapper centered on line */}
                <span
                  className={`absolute -left-[49px] sm:-left-[56px] top-0.5 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 hover:scale-110 ${iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>

                <h3 className="text-lg font-semibold">{item.role}</h3>

                <p className="mt-1 text-sm text-slate-400">
                  {item.company} • {item.duration}
                </p>

                <p className="mt-3 text-sm text-slate-300 max-w-2xl leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
        </SectionReveal>
      </div>
    </section>
  );
}
