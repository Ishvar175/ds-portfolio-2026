"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Code, Terminal, Database, BarChart, Layers, CheckCircle } from "lucide-react";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const icons = [<Terminal key="0" />, <Code key="1" />, <Layers key="2" />, <BarChart key="3" />, <Database key="4" />];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white dark:text-white text-slate-900 tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Expertise across Machine Learning frameworks, Data Pipelines, BI Tools, and Databases.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PORTFOLIO_DATA.skills.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                activeCategory === idx
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105"
                  : "glass-card text-slate-400 hover:text-white border border-red-900/30"
              }`}
            >
              {React.cloneElement(icons[idx % icons.length], { className: "w-4 h-4" })}
              {cat.title}
            </button>
          ))}
        </div>

        {/* Active Skill Category Cards */}
        <div className="glass-panel p-8 rounded-3xl border border-red-900/40">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white dark:text-white text-slate-900 mb-1">
              {PORTFOLIO_DATA.skills[activeCategory].title}
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              {PORTFOLIO_DATA.skills[activeCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTFOLIO_DATA.skills[activeCategory].skills.map((skill, idx) => (
              <div
                key={idx}
                className="bg-[#0b0812] hover:bg-[#120c1d] transition-all p-4 rounded-xl border border-red-900/30 hover:border-red-500/40 flex items-center justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  {skill.highlight ? (
                    <CheckCircle className="w-4 h-4 text-red-500 shrink-0" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-slate-600 group-hover:bg-red-400 transition-colors" />
                  )}
                  <span className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                    {skill.name}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                    skill.highlight
                      ? "bg-red-500/10 text-red-400 border-red-500/30"
                      : "bg-slate-800/60 text-slate-400 border-slate-700/50"
                  }`}
                >
                  {skill.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills Badges */}
        <div className="mt-12 text-center">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4">Soft Skills & Competencies</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {PORTFOLIO_DATA.softSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-lg bg-[#0c0914] text-slate-300 border border-red-900/30 text-xs font-medium"
              >
                ⚡ {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
