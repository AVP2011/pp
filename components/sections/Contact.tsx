"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Mail, Clock, Cpu, Layers, ArrowRight } from "lucide-react";

const CATEGORIES = [
  "AI Product",
  "Systems Architecture",
  "Backend Engineering",
  "Research Collaboration",
  "Internship / Role",
  "Open Source",
  "Other",
];

const FEATURES = [
  {
    icon: <Clock className="w-4 h-4 text-slate-400" />,
    label: "Discovery response within 24 hours",
  },
  {
    icon: <Cpu className="w-4 h-4 text-slate-400" />,
    label: "AI Systems & Automation",
  },
  {
    icon: <Layers className="w-4 h-4 text-slate-400" />,
    label: "Architecture First Approach",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(CATEGORIES[0]);
  const [brief, setBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, projectType, brief }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "Unable to send your message.");
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setProjectType(CATEGORIES[0]);
      setBrief("");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* ===== BACKGROUND GRID ===== */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(148,163,184,0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148,163,184,0.4) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial fade vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_30%,#080808_90%)]" />
        {/* Subtle glow orbs */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-blue-600/5 blur-[100px]" />

        {/* Animated scanning beam */}
        <motion.div
          className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ position: "absolute" }}
        />
      </div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.25em] text-slate-500 mb-4">
            Project Intake
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ===== LEFT: Headline + Features ===== */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-slate-500 mb-5">
              Project Intake
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05] tracking-tight mb-8">
              Let&apos;s Build The System Behind Your Next Move.
            </h2>

            <p className="text-slate-400 text-base leading-relaxed mb-10 max-w-md">
              Tell us what you&apos;re trying to automate, scale, or launch. Aryan
              engineers AI systems, automation platforms, and production&#8209;grade
              software.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md bg-white/5 border border-white/10">
                    {f.icon}
                  </span>
                  <span className="text-sm text-slate-400">{f.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Direct email link */}
            <div className="mt-10 flex items-center gap-3">
              <a
                href="mailto:aryanvinaypandey20@gmail.com"
                data-cursor="hover"
                className="group inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="underline underline-offset-4 decoration-white/20 group-hover:decoration-white/60 transition-all">
                  aryanvinaypandey20@gmail.com
                </span>
              </a>
            </div>
          </motion.div>

          {/* ===== RIGHT: Form Card ===== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="relative rounded-2xl border border-white/10 bg-[#0e0e0e] backdrop-blur-xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]">
              {/* Card top accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

              <div className="p-8">
                {/* Card label */}
                <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-600 mb-5">
                  Project Intake
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center space-y-4"
                  >
                    <div className="mx-auto w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-white">Message Received</h3>
                    <p className="text-sm text-slate-400 max-w-xs mx-auto">
                      I&apos;ll get back to you within 24 hours. Looking forward to building something great.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-semibold text-white mb-6">
                      What should the system solve?
                    </h3>

                    {/* Name */}
                    <div>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="Your name"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600
                          focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="name@company.com"
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600
                          focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all"
                      />
                    </div>

                    {/* Category Dropdown */}
                    <div className="relative">
                      <select
                        id="contact-category"
                        name="category"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full appearance-none bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white
                          focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all cursor-pointer"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat} className="bg-[#1a1a1a] text-white">
                            {cat}
                          </option>
                        ))}
                      </select>
                      {/* Dropdown chevron */}
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        rows={4}
                        placeholder="Describe the problem..."
                        className="w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-600
                          focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="
    w-full
    h-16
    rounded-full
    bg-white
    text-black
    font-bold
    flex
    items-center
    justify-center
    gap-3
    hover:scale-[1.02]
    transition-all
    disabled:opacity-60
    disabled:cursor-not-allowed
  "
                    >
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          Start The Conversation
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>
                    {error && (
                      <div
                        className="
      mt-4
      rounded-xl
      border
      border-red-500/20
      bg-red-500/5
      p-4
      text-sm
      text-red-300
    "
                        role="alert"
                      >
                        {error}
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Social links below the card */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <a
                href="https://github.com/AVP2011"
                target="_blank"
                data-cursor="hover"
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all text-xs"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/aryan-pandey-8b7ba3341"
                target="_blank"
                data-cursor="hover"
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all text-xs"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="/resume/resume.html"
                target="_blank"
                data-cursor="hover"
                className="group flex items-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all text-xs"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom status bar */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-[10px] font-mono uppercase tracking-[0.2em] text-white/15"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500/60 animate-pulse" />
            Available for Systems Challenges
          </span>
          <span>Response SLA: 24h</span>
          <span>Status: Ready</span>
          <span>Latent Space: Optimized</span>
        </motion.div> */}
      </div>
    
    </section>
  );
}
