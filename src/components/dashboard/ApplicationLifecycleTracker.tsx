"use client";

import React from "react";
import { CheckCircle2, Clock, FileCheck, Award, ChevronRight, Download, Sparkles, Building2, UserCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface LifecycleApp {
  id: string;
  referenceNumber: string;
  courseTitle: string;
  trackName: string;
  appliedDate: string;
  currentStepIndex: number; // 0, 1, 2, 3
  status: "pending" | "under_review" | "accepted" | "rejected";
}

interface LifecycleTrackerProps {
  applications?: LifecycleApp[];
}

export default function ApplicationLifecycleTracker({ applications }: LifecycleTrackerProps) {
  const { t } = useLanguage();

  const defaultApps: LifecycleApp[] = applications && applications.length > 0 ? applications : [
    {
      id: "app-1",
      referenceNumber: "TG-2026-0089",
      courseTitle: "Advanced Full-Stack Web Development & AI Agents",
      trackName: "Student (College Track)",
      appliedDate: "May 10, 2026",
      currentStepIndex: 2,
      status: "under_review",
    },
    {
      id: "app-2",
      referenceNumber: "TG-2026-0124",
      courseTitle: "CATIA for 3D Printing & Manufacturing",
      trackName: "Mechanical Engineering Track",
      appliedDate: "April 28, 2026",
      currentStepIndex: 3,
      status: "accepted",
    },
  ];

  const steps = [
    { label: "Application Received", desc: "Submitted to Techglaz System", icon: FileCheck },
    { label: "Document Review", desc: "Verifying College Credentials", icon: UserCheck },
    { label: "Technical Assessment", desc: "Domain Evaluation & Interview", icon: Clock },
    { label: "Seat Allocated & Offer", desc: "Official Admission Issued", icon: Award },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider border border-brand-accent/20">
            <Sparkles className="w-3.5 h-3.5" /> Application Lifecycle Tracker
          </span>
          <h3 className="text-2xl font-black text-white mt-2">Real-Time Enrollment Progress</h3>
          <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
            Track your stage-by-stage application lifecycle for active Techglaz training programs.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {defaultApps.map((app) => {
          return (
            <div key={app.id} className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-6">
              {/* App Meta Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#fbbf24] bg-[#fbbf24]/10 px-2.5 py-0.5 rounded border border-[#fbbf24]/20">
                      REF: {app.referenceNumber}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">• Applied {app.appliedDate}</span>
                  </div>
                  <h4 className="text-lg font-extrabold text-white mt-1">{app.courseTitle}</h4>
                  <p className="text-xs font-semibold text-slate-400">{app.trackName}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    app.status === "accepted" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                    app.status === "under_review" ? "bg-amber-500/10 text-amber-400 border border-amber-500/30" :
                    "bg-slate-800 text-slate-300"
                  }`}>
                    {app.status === "accepted" ? "Seat Allocated" : "Under Review"}
                  </span>
                </div>
              </div>

              {/* Multi-Step Pipeline Indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
                {steps.map((step, idx) => {
                  const isDone = idx < app.currentStepIndex || app.status === "accepted";
                  const isCurrent = idx === app.currentStepIndex && app.status !== "accepted";
                  const Icon = step.icon;

                  return (
                    <div
                      key={idx}
                      className={`relative flex sm:flex-col items-center sm:text-center gap-3.5 p-3.5 rounded-2xl border transition-all ${
                        isDone
                          ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300"
                          : isCurrent
                            ? "bg-brand-blue-deep/30 border-brand-blue-steel/50 text-white shadow-lg"
                            : "bg-slate-900/40 border-slate-850 text-slate-500"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${
                          isDone
                            ? "bg-emerald-500 text-slate-950"
                            : isCurrent
                              ? "bg-brand-accent text-slate-950 animate-pulse"
                              : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                      </div>

                      <div className="text-left sm:text-center space-y-0.5">
                        <p className={`text-xs font-bold leading-tight ${isDone || isCurrent ? "text-white" : "text-slate-400"}`}>
                          {step.label}
                        </p>
                        <p className="text-[10px] font-medium text-slate-500">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Status Note Footer */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2 text-xs font-medium text-slate-400 bg-slate-900/60 p-3.5 rounded-xl">
                <span>
                  💡 {app.status === "accepted"
                    ? "Congratulations! Your admission seat is confirmed. Check your email for onboarding details."
                    : "Your profile is currently under review by our IIT/CDAC mentored technical panel."}
                </span>

                <button
                  type="button"
                  className="text-xs font-bold text-[#fbbf24] hover:underline shrink-0 flex items-center gap-1"
                >
                  Download Receipt <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
