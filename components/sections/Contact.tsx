"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Mail, Clock, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";

const INQUIRY_TYPES = [
  "Full-Time / Internship Opportunity",
  "Applied AI / Systems Engineering Role",
  "Backend / Microservices Project",
  "Open Source Collaboration",
  "General Connect / Chat",
];

const CONTACT_INFO = [
  {
    icon: <Mail className="w-4 h-4 text-zinc-400" />,
    label: "Direct Email",
    value: "aryanvinaypandey20@gmail.com",
    href: "mailto:aryanvinaypandey20@gmail.com",
  },
  {
    icon: <MapPin className="w-4 h-4 text-zinc-400" />,
    label: "Location",
    value: "Mumbai, India · Open to Remote & Relocation",
  },
  {
    icon: <Clock className="w-4 h-4 text-zinc-400" />,
    label: "Response Time",
    value: "Typically replies within 24 hours",
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(INQUIRY_TYPES[0]);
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
      setProjectType(INQUIRY_TYPES[0]);
      setBrief("");
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to send your message. Please try again or email directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-4 sm:px-6 bg-black text-white border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <SectionReveal>
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[11px] font-mono uppercase tracking-[0.3em] text-zinc-500 mb-3">
              Get In Touch
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              Let&apos;s Connect <span className="text-zinc-500">&amp; Collaborate</span>
            </h2>
            <p className="mt-4 text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Seeking an Applied AI, AI Systems, or Software Engineering role? Have an interesting project or want to talk architecture? Reach out below.
            </p>
          </div>
        </SectionReveal>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          
          {/* ══ LEFT: Profile Contact & Links ══ */}
          <SectionReveal from="left">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-4">
                  Open for opportunities &amp; technical discussions.
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                  Whether you are hiring for an engineering team, building data-intensive products, or discussing research in agentic RAG and document intelligence, my inbox is always open.
                </p>
              </div>

              {/* Contact Details List */}
              <div className="space-y-4">
                {CONTACT_INFO.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl border border-white/[0.06] bg-[#0F0F12]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors underline-offset-4 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-sm text-zinc-300 font-medium">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social / Profiles */}
              <div>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-3">
                  Online Profiles &amp; Resume
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://github.com/AVP2011"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.08] bg-[#0F0F12] text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/aryan-pandey-8b7ba3341"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.08] bg-[#0F0F12] text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href="/resume/Aryan_Pandey_Resume-6.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.08] bg-[#0F0F12] text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/20 transition-all"
                  >
                    Résumé PDF ↗
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* ══ RIGHT: Clean Developer Contact Form ══ */}
          <SectionReveal from="right">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0F0F12] p-6 sm:p-8 relative shadow-2xl">
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  Send a Message
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill in your details and I will get back to you promptly.
                </p>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto w-12 h-12 rounded-full bg-white/[0.05] border border-white/15 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-zinc-200" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Delivered</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Thanks for reaching out! I&apos;ve received your message and will respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-mono text-zinc-400 hover:text-white underline underline-offset-4 pt-2 cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g. Alex Smith"
                      className="w-full bg-black/60 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600
                        focus:outline-none focus:border-white/25 focus:bg-black/90 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="alex@example.com"
                      className="w-full bg-black/60 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600
                        focus:outline-none focus:border-white/25 focus:bg-black/90 transition-all"
                    />
                  </div>

                  {/* Topic / Inquiry Type */}
                  <div>
                    <label htmlFor="contact-type" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                      Subject / Inquiry Type
                    </label>
                    <div className="relative">
                      <select
                        id="contact-type"
                        name="projectType"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full appearance-none bg-black/60 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white
                          focus:outline-none focus:border-white/25 focus:bg-black/90 transition-all cursor-pointer"
                      >
                        {INQUIRY_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#141416] text-white">
                            {type}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="brief"
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      required
                      rows={4}
                      placeholder="Tell me about the role, project, or what you'd like to discuss..."
                      className="w-full bg-black/60 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600
                        focus:outline-none focus:border-white/25 focus:bg-black/90 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 rounded-xl bg-white text-black font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-zinc-200 transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-lg mt-2"
                  >
                    {loading ? (
                      <span className="font-mono text-xs">Sending message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {error && (
                    <div className="mt-3 rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-xs text-red-300">
                      {error}
                    </div>
                  )}
                </form>
              )}
            </div>
          </SectionReveal>

        </div>
      </div>
    </section>
  );
}
