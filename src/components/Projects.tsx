"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { FolderGit2, ExternalLink, Github, Star } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Machine Learning & AI", "Data Analysis & EDA"];

  const filteredProjects = filter === "All" 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 relative bg-[#06050b]/80 border-t border-b border-red-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED PORTFOLIO WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white dark:text-white text-slate-900 tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            End-to-end Machine Learning forecasting engines, AI platforms, and data analytics dashboards.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filter === cat
                  ? "bg-red-600 text-white shadow-md shadow-red-600/30"
                  : "glass-card text-slate-400 hover:text-white border border-red-900/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`glass-card p-6 rounded-3xl border flex flex-col justify-between relative group ${
                project.featured ? "border-red-600/40 shadow-xl shadow-red-600/10" : "border-red-900/30"
              }`}
            >
              {project.featured && (
                <div className="absolute -top-3 right-6 bg-red-600 text-white text-[10px] font-mono uppercase font-bold px-3 py-0.5 rounded-full shadow flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" /> Featured Project
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-red-500 font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="text-xs text-slate-500">{project.period}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white dark:text-white text-slate-900 group-hover:text-red-500 transition-colors leading-snug mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics Badges */}
                {project.metrics && (
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-[#0c0914] p-2 rounded-xl border border-red-900/40 text-center">
                        <span className="text-[10px] text-slate-400 block">{metric.label}</span>
                        <span className="text-xs font-bold text-red-400 font-mono">{metric.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key Highlights Bullet points */}
                <div className="space-y-1.5 pt-2 border-t border-red-900/30">
                  {project.highlights.slice(0, 3).map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="text-red-500 font-mono mt-0.5">›</span>
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Links & Tags */}
              <div className="pt-6 mt-6 border-t border-red-900/30 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-md bg-[#0c0914] text-slate-400 border border-red-900/30 text-[10px] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 rounded-xl font-semibold text-xs text-white bg-red-600 hover:bg-red-500 text-center flex items-center justify-center gap-1.5 shadow-md shadow-red-600/30 min-h-[42px] active:scale-95 transition-all"
                    >
                      Live Demo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-4 rounded-xl text-slate-300 glass-card hover:text-white border border-red-900/30 flex items-center justify-center gap-1.5 text-xs min-h-[42px] active:scale-95 transition-all"
                      aria-label="View Code on GitHub"
                    >
                      <Github className="w-4 h-4 text-red-500" /> GitHub Repo
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
