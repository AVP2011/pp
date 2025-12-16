"use client";

import { motion } from "motion/react";
import Image from "next/image";
import FloatingLogos from "@/components/visuals/FloatingLogos";

export default function GitHubStats() {
  return (
    <section id="github" className="relative py-24 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold">GitHub Activity</h2>
          <p className="mt-3 text-slate-400">
            A snapshot of my open-source work and coding consistency.
          </p>
        </motion.div>
{/* Stats Grid */}
<div className="grid gap-10 md:grid-cols-2 items-center">
  <FloatingLogos />

  {/* <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="relative rounded-2xl border border-white/20
    bg-gradient-to-br from-white/5 via-white/10 to-transparent
    p-5 overflow-hidden"
  >
    {/* <Image
      src="https://github-readme-stats.vercel.app/api/top-langs/?username=AVP2011&layout=compact&theme=transparent&hide_border=true"
      alt="Top Languages"
      width={500}
      height={200}
      unoptimized
    /> */}
  {/* </motion.div> */} 

  {/* Right: Top Languages Card */}
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="rounded-2xl border border-white/10 bg-white/5 p-4
    flex justify-center"
  >
    <Image
      src="https://github-readme-stats.vercel.app/api/top-langs/?username=AVP2011&layout=compact&theme=transparent&hide_border=true"
      alt="Top Languages"
      width={500}
      height={200}
      unoptimized
    />
  </motion.div>
          {/* Contributions Card */}
  {/* <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: 0.1 }}
    className="rounded-2xl border border-white/10 bg-white/5 p-4 flex justify-center overflow-x-auto"
  >
    <Image
      src="https://ghchart.rshah.org/AVP2011"
      alt="GitHub contribution graph"
      width={900}
      height={160}
      unoptimized
    />
  </motion.div> */}
        </div>
      </div>
    </section>
  );
}
