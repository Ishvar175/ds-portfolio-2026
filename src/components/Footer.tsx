"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-[#050409] border-t border-red-950/40 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-red-500/50 shadow-md bg-slate-900">
            <img
              src="/ishvar_photo.jpg"
              alt="Ishvar Awchar"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="font-bold text-white text-sm">{PORTFOLIO_DATA.personal.name}</p>
            <p className="text-[11px] text-slate-500 font-mono">{PORTFOLIO_DATA.personal.role}</p>
          </div>
        </div>

        <div className="flex items-center gap-6 font-semibold">
          <a href="#about" className="hover:text-red-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-red-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-red-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-red-400 transition-colors">Experience</a>
          <a href="#education" className="hover:text-red-400 transition-colors">Education</a>
          <a href="#contact" className="hover:text-red-400 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_DATA.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg border border-slate-800"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_DATA.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-400 hover:text-red-400 bg-slate-900 rounded-lg border border-slate-800"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-900 text-center text-slate-500 font-mono text-[11px]">
        <p>© {new Date().getFullYear()} Ishvar Awchar. All rights reserved.</p>
      </div>
    </footer>
  );
}
