"use client";

import React, { useState } from "react";
import { 
  GraduationCap, 
  Sparkles, 
  ExternalLink, 
  Clock, 
  Award, 
  X, 
  BookOpen, 
  CheckCircle2, 
  Info, 
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

export default function InternshipMarquee() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const FORM_URL = "https://forms.gle/cbn5tkvLtrpnD9aU9";

  const marqueeItems = [
    {
      badge: "AICTE APPROVED • BEU 3RD SEM",
      highlight: "15-Day Technical Internship",
      description: "Conducted as per Bihar Engineering University & AICTE Curriculum Guidelines",
      icon: GraduationCap,
    },
    {
      badge: "LIVE INDUSTRY PROJECTS",
      highlight: "Hands-on Technical Skill Training",
      description: "Real-world Project Implementation • Mentor Guidance • GitHub Portfolio",
      icon: Sparkles,
    },
    {
      badge: "OFFICIAL CERTIFICATION",
      highlight: "AICTE & BEU Recognized Certificate",
      description: "Project Evaluation Report & Letter of Recommendation for Academic Submission",
      icon: Award,
    },
    {
      badge: "POPULAR DOMAINS",
      highlight: "Web Dev • AI/ML • Python • Cyber Security • IoT",
      description: "Choose from in-demand industry-standard technology tracks",
      icon: BookOpen,
    },
    {
      badge: "LIMITED BATCH SIZE",
      highlight: "Registrations Active for 3rd Sem",
      description: "Submit your registration via the official Google Form now",
      icon: Clock,
    },
  ];

  return (
    <>
      {/* ===== TOP INTERNSHIP MARQUEE BAR ===== */}
      <aside 
        aria-label="Bihar Engineering University 15-Day AICTE Approved Internship Announcement"
        className="relative w-full bg-gradient-to-r from-[#020b18] via-[#081b35] to-[#030e20] text-white border-b-2 border-blue-500/40 shadow-xl shadow-blue-950/40 overflow-hidden z-40"
      >
        {/* Subtle decorative background gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.25),rgba(255,255,255,0))] pointer-events-none" />
        <div className="absolute top-0 left-0 bottom-0 w-8 md:w-16 bg-gradient-to-r from-[#020b18] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-32 sm:right-40 md:right-56 bottom-0 w-10 md:w-20 bg-gradient-to-l from-[#030e20] to-transparent z-10 pointer-events-none" />

        <div className="flex items-center h-12 md:h-14 w-full">
          {/* Static Left Badge — Larger & More Focusable */}
          <div className="flex items-center shrink-0 pl-3 sm:pl-5 pr-3 sm:pr-4 py-1.5 bg-gradient-to-r from-blue-600/40 via-indigo-600/30 to-blue-900/40 border-r-2 border-blue-400/30 backdrop-blur-md z-20 gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
              <div className="flex items-center gap-1.5 font-black text-xs sm:text-[13px] text-amber-300 uppercase tracking-wider whitespace-nowrap drop-shadow-sm">
                <GraduationCap className="w-4 h-4 text-amber-400 shrink-0" />
                <span>BEU Bihar</span>
                <span className="text-slate-300 font-bold hidden md:inline">• 3rd Sem</span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-extrabold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-1.5 py-0.2 rounded tracking-wide whitespace-nowrap uppercase">
                AICTE Approved
              </span>
            </div>
          </div>

          {/* Scrolling Marquee Content — Increased Size */}
          <div className="w-full flex overflow-hidden whitespace-nowrap group">
            <div className="flex animate-scroll group-hover:[animation-play-state:paused] transition-transform">
              {/* Repeat 4 times for seamless infinite scroll */}
              {[...Array(4)].map((_, loopIdx) => (
                <React.Fragment key={loopIdx}>
                  {marqueeItems.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={`${loopIdx}-${idx}`}
                        className="inline-flex items-center gap-3 px-5 sm:px-8 text-[13px] sm:text-sm text-slate-100 cursor-pointer"
                        onClick={() => setIsModalOpen(true)}
                        title="Click to view full internship guidelines and details"
                      >
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-bold bg-blue-500/25 text-blue-200 border border-blue-400/40 tracking-wider uppercase shadow-sm">
                          {item.badge}
                        </span>
                        <span className="font-extrabold text-white tracking-wide text-sm sm:text-[15px] drop-shadow-sm">
                          {item.highlight}:
                        </span>
                        <span className="text-slate-200 font-medium">
                          {item.description}
                        </span>
                        <span className="text-amber-400 font-bold mx-3 select-none text-sm">
                          ✦
                        </span>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Action CTA & Controls Overlay — Non-dismissible */}
          <div className="absolute right-0 top-0 bottom-0 z-30 flex items-center pr-3 sm:pr-4 pl-6 bg-gradient-to-l from-[#030e20] via-[#030e20]/95 to-transparent">
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Details / Guidelines Modal Trigger */}
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-2.5 py-1.5 rounded-xl text-slate-200 hover:text-white bg-blue-900/40 hover:bg-blue-800/60 border border-blue-500/30 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                aria-label="View internship guidelines and syllabus details"
                title="View Full Guidelines & Syllabus"
              >
                <Info className="w-3.5 h-3.5 text-blue-300" />
                <span className="hidden sm:inline">Details</span>
              </button>

              {/* Direct Google Form Registration Button — Enhanced Size & Glow */}
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs sm:text-sm px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_25px_rgba(245,158,11,0.8)] transition-all hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Register Now</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* ===== INTERNSHIP DETAILS MODAL ===== */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="relative w-full max-w-2xl bg-gradient-to-b from-[#0b1626] to-[#040914] border-2 border-blue-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-blue-950/90 text-white overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient background glow inside modal */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Modal Header */}
            <div className="flex items-start justify-between pb-5 border-b border-slate-800">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-600/40 shrink-0">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Bihar Engineering University (BEU)
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      AICTE Approved
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    15-Day Technical Internship Program
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                    Mandatory curriculum internship for 3rd Semester B.Tech / BE Students as per University Guidelines
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Highlights */}
            <div className="my-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-sm">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-sm mb-1.5">
                    <Clock className="w-4 h-4" />
                    <span>Duration & Eligibility</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong>15 Days Intensive Track:</strong> Specifically crafted for 3rd Semester Bihar Engineering University students adhering to university & AICTE norms.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-sm">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-1.5">
                    <Award className="w-4 h-4" />
                    <span>Certification & Credit</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong>AICTE & BEU Recognized:</strong> Official Internship Certificate, Project Evaluation Report, and Letter of Completion valid for college credit.
                  </p>
                </div>
              </div>

              {/* Program Key Highlights */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-blue-900/50">
                <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Key Highlights & Deliverables:
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <span className="text-blue-400 font-bold mt-0.5">✓</span>
                    <span><strong>Hands-on Project Development:</strong> Build and deploy live, production-grade applications with guided mentor reviews.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-blue-400 font-bold mt-0.5">✓</span>
                    <span><strong>Cutting-Edge Domains:</strong> Web Development (Full Stack / MERN / Next.js), Python & AI/ML, Data Science, Cyber Security, and IoT.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-blue-400 font-bold mt-0.5">✓</span>
                    <span><strong>Academic Compliance:</strong> Complete assistance with daily logbooks, project synopsis, and academic submission reports.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-blue-400 font-bold mt-0.5">✓</span>
                    <span><strong>Career Boost:</strong> GitHub portfolio building, resume review, and interview preparation sessions.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
              <span className="text-xs text-slate-400 text-center sm:text-left">
                Click below to complete your registration on Google Forms.
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-1/2 sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-semibold text-xs transition-colors text-center"
                >
                  Close
                </button>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold px-6 py-2.5 rounded-xl text-xs shadow-lg shadow-amber-500/40 transition-all hover:scale-105 text-center"
                >
                  <span>Open Google Form</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
