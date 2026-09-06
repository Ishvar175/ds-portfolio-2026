"use client";

import React, { useEffect, useRef } from "react";

export default function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || 600;
      height = canvas.height = canvas.parentElement?.clientHeight || 600;
    };

    window.addEventListener("resize", handleResize);

    const numParticles = 45;
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }[] = [];

    const colors = ["#ef4444", "#dc2626", "#f87171", "#b91c1c"];

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2.5 + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(239, 68, 68, ${0.25 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[380px] md:min-h-[480px] flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full rounded-2xl pointer-events-none" />
      <div className="relative z-10 p-8 glass-panel rounded-2xl border border-red-500/20 max-w-sm text-center shadow-2xl animate-float">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-tr from-red-600 via-rose-600 to-red-400 p-1 flex items-center justify-center shadow-lg shadow-red-500/40">
          <div className="w-full h-full bg-[#08070e] rounded-full flex items-center justify-center text-red-500 font-mono text-2xl font-bold">
            IA
          </div>
        </div>
        <h3 className="text-xl font-bold text-white dark:text-white text-slate-900 mb-1">Ishvar Awchar</h3>
        <p className="text-xs text-red-500 font-mono uppercase tracking-widest mb-3">Data Scientist & ML Engineer</p>
        <div className="grid grid-cols-2 gap-2 text-left pt-2 border-t border-red-900/40 text-xs">
          <div className="bg-[#0c0914] p-2 rounded border border-red-900/30">
            <span className="text-slate-400 block text-[10px]">Model Accuracy</span>
            <span className="text-emerald-400 font-bold font-mono">80%+</span>
          </div>
          <div className="bg-[#0c0914] p-2 rounded border border-red-900/30">
            <span className="text-slate-400 block text-[10px]">WAPE Metric</span>
            <span className="text-red-400 font-bold font-mono">14.87%</span>
          </div>
          <div className="bg-[#0c0914] p-2 rounded border border-red-900/30">
            <span className="text-slate-400 block text-[10px]">Risk Scored</span>
            <span className="text-rose-400 font-bold font-mono">₹2.52 Cr</span>
          </div>
          <div className="bg-[#0c0914] p-2 rounded border border-red-900/30">
            <span className="text-slate-400 block text-[10px]">Education</span>
            <span className="text-amber-400 font-bold font-mono">BE (Honours)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
