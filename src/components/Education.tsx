"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { GraduationCap, BookCheck, Sparkles } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 relative bg-[#06050b]/80 border-t border-b border-red-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white dark:text-white text-slate-900 tracking-tight">
            Education & <span className="gradient-text">Academic Honours</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Savitribai Phule Pune University degree with specialized Data Science specialization.
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-3xl mx-auto glass-panel p-8 rounded-3xl border border-red-900/40 space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-400 font-mono text-xs font-bold border border-red-500/30 inline-block mb-2">
                GPA: {PORTFOLIO_DATA.education.cgpa}
              </span>
              <h3 className="text-xl font-bold text-white dark:text-white text-slate-900 leading-snug">
                {PORTFOLIO_DATA.education.degree}
              </h3>
              <p className="text-sm text-red-400 font-medium">{PORTFOLIO_DATA.education.institution}</p>
            </div>

            <div className="text-xs text-slate-400 font-mono sm:text-right">
              <span className="block">{PORTFOLIO_DATA.education.period}</span>
              <span className="text-emerald-400 font-bold block mt-1">{PORTFOLIO_DATA.education.status}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <BookCheck className="w-4 h-4 text-red-500" /> Highlights & Coursework
            </h4>
            <div className="space-y-2">
              {PORTFOLIO_DATA.education.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Sparkles className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
