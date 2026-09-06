"use client";

import React, { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import TechWheel from "./TechWheel";
import { ArrowRight, Download, ExternalLink, MapPin, Mail, Github, Linkedin } from "lucide-react";

export default function Hero() {
  const roles = [
    "Data Scientist",
    "ML Engineer",
    "Time Series Specialist",
    "BE Mechanical (Data Science Honours)",
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const targetRole = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(targetRole.substring(0, displayText.length + 1));
        if (displayText === targetRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setDisplayText(targetRole.substring(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#08070e] via-[#0c0914] to-[#08070e]">
      {/* Background Red Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>{PORTFOLIO_DATA.personal.status}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                Hi, I'm{" "}
                <span className="gradient-text">{PORTFOLIO_DATA.personal.name}</span>
              </h1>
              <div className="h-8 sm:h-10 text-lg sm:text-2xl font-mono text-red-500 flex items-center gap-1 font-semibold">
                <span>{displayText}</span>
                <span className="animate-pulse">|</span>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              {PORTFOLIO_DATA.personal.bio}
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 bg-[#0c0914] px-3 py-1.5 rounded-lg border border-red-900/40">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span className="truncate">{PORTFOLIO_DATA.personal.location}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#0c0914] px-3 py-1.5 rounded-lg border border-red-900/40">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{PORTFOLIO_DATA.personal.email}</span>
              </div>
            </div>

            {/* Action Buttons with Mobile Full-Width Touch Targets */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="/Ishvar_Awchar_Resume.pdf"
                download="Ishvar_Awchar_Resume.pdf"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 text-sm transition-all hover:scale-[1.02] active:scale-95 text-center min-h-[44px]"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <a
                href="#projects"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-slate-200 glass-card hover:text-white flex items-center justify-center gap-2 text-sm transition-all border border-red-900/50 hover:border-red-500/60 active:scale-95 text-center min-h-[44px]"
              >
                Explore Projects <ArrowRight className="w-4 h-4 text-red-500" />
              </a>
              <a
                href={PORTFOLIO_DATA.projects[0].liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-slate-200 glass-card hover:text-white flex items-center justify-center gap-2 text-sm transition-all border border-red-900/50 hover:border-red-500/60 active:scale-95 text-center min-h-[44px]"
              >
                Live Demo <ExternalLink className="w-4 h-4 text-red-500" />
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-4 border-t border-red-900/30">
              <span className="text-xs text-slate-500 font-mono font-semibold">CONNECT:</span>
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-slate-400 hover:text-white bg-[#0c0914] hover:bg-red-900/30 rounded-lg border border-red-900/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 text-slate-400 hover:text-red-400 bg-[#0c0914] hover:bg-red-900/30 rounded-lg border border-red-900/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Column: Embedded Tech Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-6 lg:mt-0">
            <div className="w-full flex items-center justify-center min-h-[420px] sm:min-h-[480px]">
              <TechWheel />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
