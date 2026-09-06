"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Award, BookOpen, Cpu, Target, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 relative bg-[#06050b]/80 border-t border-b border-red-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>BACKGROUND & IMPACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="gradient-text">Ishvar Awchar</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Combining Mechanical Engineering precision with Data Science & Machine Learning intelligence.
          </p>
        </div>

        {/* Stats Grid - Mobile 2x2 Layout */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-16">
          {PORTFOLIO_DATA.stats.map((stat, idx) => (
            <div key={idx} className="bg-[#0b0812]/90 hover:bg-[#120c1d]/90 transition-all duration-300 p-4 sm:p-6 rounded-2xl text-center border border-red-900/30 hover:border-red-500/50 shadow-lg shadow-black/60 group">
              <span className="text-2xl sm:text-4xl font-extrabold text-red-500 font-mono block mb-1 tracking-tight group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_12px_rgba(239,68,68,0.3)]">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-xs text-slate-300 font-bold uppercase tracking-wider block mb-1">
                {stat.label}
              </span>
              {stat.detail && (
                <span className="text-[9px] sm:text-[10px] text-slate-500 font-mono block truncate">
                  {stat.detail}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Feature Box */}
          <div className="lg:col-span-6 glass-panel p-8 rounded-3xl space-y-6 border border-red-900/40">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Data-Driven Problem Solver</h3>
                <p className="text-xs text-slate-400 font-mono">Statistical Modeling • Predictive Systems</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              I specialize in designing and deploying end-to-end Machine Learning pipelines. From data extraction, cleaning, and exploratory analysis to hyperparameter tuning and model deployment, I focus on delivering tangible metrics—like reducing WAPE forecasting error to 14.87% and scoring ₹2.52 Cr in inventory risk exposure.
            </p>

            <div className="space-y-3 pt-2 border-t border-red-900/30">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300">
                  <strong className="text-white">Predictive Accuracy:</strong> 80%+ prediction accuracy achieved in Edunet hardware & student performance models.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300">
                  <strong className="text-white">Optimization:</strong> 33% efficiency boost in recommendation systems through algorithmic tuning.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-xs text-slate-300">
                  <strong className="text-white">Production Deployment:</strong> FastAPI REST APIs hosted on Render and Streamlit dashboards live on Streamlit Cloud.
                </span>
              </div>
            </div>
          </div>

          {/* Right Education & Specialization Cards */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Education Highlight Card */}
            <div className="glass-card p-6 rounded-2xl border border-red-900/30 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">Education Specialization</span>
                <h4 className="text-base font-bold text-white">{PORTFOLIO_DATA.education.degree}</h4>
                <p className="text-xs text-slate-400">{PORTFOLIO_DATA.education.institution} ({PORTFOLIO_DATA.education.period})</p>
                <div className="inline-block mt-2 px-2.5 py-1 rounded bg-[#0c0914] text-red-400 text-xs font-mono font-bold border border-red-900/30">
                  GPA: {PORTFOLIO_DATA.education.cgpa}
                </div>
              </div>
            </div>

            {/* Core Domain Expertise Card */}
            <div className="glass-card p-6 rounded-2xl border border-red-900/30 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-red-500" /> Professional Focus Areas
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-[#0c0914] p-3 rounded-xl border border-red-900/30 space-y-1">
                  <span className="font-semibold text-red-400 block">Machine Learning</span>
                  <span className="text-slate-400 text-[11px]">XGBoost, Random Forest, Regression, Classification</span>
                </div>
                <div className="bg-[#0c0914] p-3 rounded-xl border border-red-900/30 space-y-1">
                  <span className="font-semibold text-rose-400 block">Time Series Analysis</span>
                  <span className="text-slate-400 text-[11px]">Prophet, ARIMA, LSTM Deep Learning</span>
                </div>
                <div className="bg-[#0c0914] p-3 rounded-xl border border-red-900/30 space-y-1">
                  <span className="font-semibold text-emerald-400 block">Business Intelligence</span>
                  <span className="text-slate-400 text-[11px]">PowerBI, Tableau, SAS, Matplotlib/Seaborn</span>
                </div>
                <div className="bg-[#0c0914] p-3 rounded-xl border border-red-900/30 space-y-1">
                  <span className="font-semibold text-amber-400 block">Data Engineering & API</span>
                  <span className="text-slate-400 text-[11px]">Python, SQL, FastAPI, Streamlit, Pandas</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
