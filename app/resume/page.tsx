import React from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "Resume | Aryan Vinay Pandey - AI Systems Engineer",
  description: "ATS-optimized single-page resume of Aryan Vinay Pandey, targeting AI Systems Engineering and Applied AI roles at top AI startups.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-28 pb-16 px-4 max-w-5xl mx-auto w-full">
        {/* Banner & Action Bar */}
        <div className="mb-6 bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <span>📄 ATS-Optimized Resume</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">
                AI Systems Target
              </span>
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Formatted for 98%+ parser compatibility (Greenhouse, Lever, Workday, Ashby) and 1-click PDF printing.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <a
              href="/resume/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Open Printable HTML
            </a>
          </div>
        </div>

        {/* Embedded HTML Resume Frame */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-700 min-h-[1100px]">
          <iframe
            src="/resume/resume.html"
            className="w-full h-[1150px] border-none"
            title="Aryan Vinay Pandey Resume"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
