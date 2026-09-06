"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import confetti from "canvas-confetti";
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle, MessageSquare } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);

    try {
      // 1. Send via FormSubmit API endpoint to ishvarawchar175@gmail.com
      await fetch("https://formsubmit.co/ajax/ishvarawchar175@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`,
          _template: "table",
          _captcha: "false",
        }),
      }).catch(() => {});

      // 2. Open direct mailto client as fail-safe backup trigger
      const mailtoUrl = `mailto:ishvarawchar175@gmail.com?subject=New Portfolio Inquiry from ${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.open(mailtoUrl, "_blank");

      // 3. Trigger confetti celebration & set success state
      setSubmitted(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Send a direct message — it delivers straight to my inbox at <strong className="text-red-400 font-mono">ishvarawchar175@gmail.com</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="glass-panel p-6 rounded-3xl border border-red-900/40 space-y-6">
              <h3 className="text-xl font-bold text-white mb-2">Direct Contact Details</h3>

              <a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#0c0914] border border-red-900/30 hover:border-red-500/40 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">EMAIL INBOX</span>
                  <span className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                    {PORTFOLIO_DATA.personal.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${PORTFOLIO_DATA.personal.rawPhone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#0c0914] border border-red-900/30 hover:border-red-500/40 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">PHONE</span>
                  <span className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                    {PORTFOLIO_DATA.personal.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#0c0914] border border-red-900/30">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-mono">LOCATION</span>
                  <span className="text-sm font-semibold text-white">
                    {PORTFOLIO_DATA.personal.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-panel p-6 rounded-3xl border border-red-900/40 flex items-center justify-around">
              <a
                href={PORTFOLIO_DATA.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5 text-red-500" /> GitHub Profile
              </a>
              <div className="h-6 w-[1px] bg-red-900/40" />
              <a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-red-400 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-red-500" /> LinkedIn Profile
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Direct Email Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-red-900/40 relative">
            {submitted ? (
              <div className="text-center py-8 sm:py-12 space-y-4 animate-in fade-in duration-300">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">Message Sent to Ishvar's Gmail!</h3>
                <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                  Thank you! Your inquiry has been dispatched directly to <strong className="text-red-400 font-mono">ishvarawchar175@gmail.com</strong>.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", message: "" });
                    }}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-semibold text-white bg-[#0c0914] border border-red-900/40 hover:bg-red-900/30 min-h-[44px]"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={`mailto:ishvarawchar175@gmail.com?subject=Portfolio Inquiry&body=Hi Ishvar,`}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-semibold text-white bg-red-600 hover:bg-red-500 min-h-[44px] flex items-center justify-center gap-1.5"
                  >
                    <Mail className="w-4 h-4" /> Open Gmail Client
                  </a>
                </div>
              </div>
            ) : (
              <form
                action="https://formsubmit.co/ishvarawchar175@gmail.com"
                method="POST"
                onSubmit={() => {
                  setSubmitted(true);
                  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
                }}
                className="space-y-5"
              >
                {/* FormSubmit Configuration Fields */}
                <input type="hidden" name="_subject" value="New Portfolio Contact Form Message for Ishvar Awchar" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_next" value="https://ishvar-portfolio.vercel.app/#contact" />

                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Send Direct Message to Ishvar</h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    ● Direct to Gmail
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0c0914] border border-red-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-red-500 text-base sm:text-sm min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Your Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0c0914] border border-red-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-red-500 text-base sm:text-sm min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5 uppercase">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Ishvar, I would like to discuss a Data Science role / project..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0c0914] border border-red-900/40 text-white placeholder-slate-600 focus:outline-none focus:border-red-500 text-base sm:text-sm resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 py-4 rounded-xl font-semibold text-white bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 text-sm transition-all hover:scale-[1.01] active:scale-95 min-h-[44px]"
                  >
                    Send Message to Gmail <Send className="w-4 h-4" />
                  </button>
                  <a
                    href={`mailto:ishvarawchar175@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(
                      formData.name || "Recruiter"
                    )}&body=${encodeURIComponent(formData.message || "Hi Ishvar,")}`}
                    className="px-5 py-4 rounded-xl font-semibold text-slate-200 glass-card hover:text-white border border-red-900/40 flex items-center justify-center gap-1.5 text-xs min-h-[44px] active:scale-95 transition-all"
                  >
                    <Mail className="w-4 h-4 text-red-500" /> Open Email Client
                  </a>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
