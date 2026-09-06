"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER & INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white dark:text-white text-slate-900 tracking-tight">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Hands-on data science internships engineering predictive analytics models.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {PORTFOLIO_DATA.experiences.map((exp) => (
            <div
              key={exp.id}
              className="glass-panel p-8 rounded-3xl border border-red-900/40 relative overflow-hidden group hover:border-red-500/40 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-red-900/30">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-red-500/10 text-red-400 font-mono text-[10px] uppercase font-bold border border-red-500/30">
                      {exp.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white dark:text-white text-slate-900 group-hover:text-red-500 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-medium">
                    <Building2 className="w-4 h-4 text-red-500" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-slate-400 font-mono md:text-right">
                  <div className="flex items-center gap-1.5 md:justify-end">
                    <Calendar className="w-3.5 h-3.5 text-red-500" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 md:justify-end">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Achievements Bullet Points */}
              <div className="space-y-3 mb-6">
                {exp.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-1" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* Skill Tags */}
              <div className="pt-4 border-t border-red-900/30 flex flex-wrap gap-2">
                {exp.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-[#0c0914] text-slate-300 border border-red-900/40 text-xs font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
