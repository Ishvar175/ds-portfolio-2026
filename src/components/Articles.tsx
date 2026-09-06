"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { BookOpen, ExternalLink, ArrowRight, Clock, Tag } from "lucide-react";

export default function Articles() {
  return (
    <section id="articles" className="py-20 relative bg-[#06050b]/80 border-t border-b border-red-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>TECHNICAL WRITE-UPS & CASE STUDIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering & <span className="gradient-text">Data Insights</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Detailed technical write-ups on time-series ensembles, predictive maintenance, and ML system architecture.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.articles.map((article) => (
            <div
              key={article.id}
              className="bg-[#0b0812] hover:bg-[#110c1c] transition-all duration-300 p-8 rounded-3xl border border-red-900/30 hover:border-red-500/50 flex flex-col justify-between group shadow-xl shadow-black/50"
            >
              <div className="space-y-4">
                {/* Meta info */}
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="text-red-400 font-semibold">{article.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono mt-1">
                    {article.subtitle}
                  </p>
                </div>

                {/* Summary */}
                <p className="text-slate-300 text-sm leading-relaxed">
                  {article.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {article.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#160d24] text-red-300 border border-red-900/40 text-[11px] font-mono flex items-center gap-1"
                    >
                      <Tag className="w-3 h-3 text-red-500" /> {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link */}
              {article.url && (
                <div className="pt-6 mt-6 border-t border-red-900/30 flex items-center justify-between">
                  <span className="text-xs text-slate-400 group-hover:text-white transition-colors">
                    Read Case Study
                  </span>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 group-hover:translate-x-1 transition-transform"
                  >
                    <span>View Repository & Docs</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
