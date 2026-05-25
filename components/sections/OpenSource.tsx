"use client";

import { motion } from "motion/react";
import { Code2, ExternalLink } from "lucide-react";

export default function OpenSource() {
  const contributions = [
    {
      title: "Active on GitHub",
      desc: "Exploring open source opportunities and contributing to projects that bridge ML and systems engineering.",
      icon: "🚀",
      status: "In Progress"
    },
    {
      title: "Learning Through Code",
      desc: "Leveraging open source to understand industry-standard patterns and best practices in production systems.",
      icon: "📚",
      status: "Ongoing"
    },
    {
      title: "Building in Public",
      desc: "Developing projects with the intent to open-source and help the community solve real problems.",
      icon: "🔧",
      status: "Ready"
    },
  ];

  return (
    <section
      id="opensource"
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
          <h2 className="text-3xl md:text-4xl font-bold">Open Source</h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto text-sm">
            Passionate about building in public and contributing to tools that empower developers. Currently exploring opportunities to make meaningful contributions to the open source ecosystem.
          </p>
        </motion.div>

        {/* Contributions Grid */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {contributions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/5 transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 mb-4">{item.desc}</p>
              <div className="inline-block px-2 py-1 rounded-full text-xs bg-indigo-500/20 text-indigo-300">
                {item.status}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center"
        >
          <h3 className="text-xl font-semibold mb-3">Explore My GitHub</h3>
          <p className="text-slate-400 mb-6 text-sm max-w-xl mx-auto">
            Check out my repositories, contributions, and ongoing projects. Always open to collaborations and learning from the community.
          </p>
          <a
            href="https://github.com/AVP2011"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition font-semibold"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            Visit GitHub Profile
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
