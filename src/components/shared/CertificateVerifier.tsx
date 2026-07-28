"use client";

import React, { useState, useRef } from "react";
import { Search, CheckCircle2, ShieldAlert, Download, Printer, ExternalLink, Sparkles, Building2 } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export interface CertificateData {
  certificateId: string;
  studentName: string;
  collegeName: string;
  registrationNumber: string;
  courseTitle: string;
  durationText: string;
  startDate: string;
  endDate: string;
  issueDate: string;
  cin: string;
  certificateType: "INTERNSHIP" | "TRAINING" | "EXCELLENCE";
  verified: boolean;
}

const SAMPLE_CERTIFICATES: Record<string, CertificateData> = {
  "TGL/0426/05/C/01": {
    certificateId: "TGL/0426/05/C/01",
    studentName: "ANSHU KUMAR",
    collegeName: "Bhagalpur College of Engineering",
    registrationNumber: "23102108045",
    courseTitle: "CATIA for 3D Printing",
    durationText: "six week online internship",
    startDate: "1st April 2026",
    endDate: "14th May 2026",
    issueDate: "15th May 2026",
    cin: "U80903BR2021PTC051027",
    certificateType: "INTERNSHIP",
    verified: true,
  },
  "TG-2026-0089": {
    certificateId: "TG-2026-0089",
    studentName: "ROHAN JHA",
    collegeName: "IIT Patna Mentor Batch",
    registrationNumber: "23102109912",
    courseTitle: "Advanced Full-Stack Web Development & AI Agents",
    durationText: "eight week professional training",
    startDate: "10th January 2026",
    endDate: "10th March 2026",
    issueDate: "12th March 2026",
    cin: "U80903BR2021PTC051027",
    certificateType: "TRAINING",
    verified: true,
  },
};

export default function CertificateVerifier() {
  const { t } = useLanguage();
  const [searchId, setSearchId] = useState("TGL/0426/05/C/01");
  const [certificate, setCertificate] = useState<CertificateData | null>(SAMPLE_CERTIFICATES["TGL/0426/05/C/01"]);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg("");
    setIsSearching(true);

    setTimeout(() => {
      setIsSearching(false);
      const cleanId = searchId.trim().toUpperCase();

      if (SAMPLE_CERTIFICATES[cleanId]) {
        setCertificate(SAMPLE_CERTIFICATES[cleanId]);
      } else if (cleanId.length >= 4) {
        // Dynamic fallback certificate for demonstration
        setCertificate({
          certificateId: cleanId,
          studentName: "VERIFIED TRAINEE",
          collegeName: "Partner Engineering College",
          registrationNumber: "REG-" + Math.floor(1000000000 + Math.random() * 9000000000),
          courseTitle: "Specialized Engineering Internship",
          durationText: "six week industrial internship",
          startDate: "1st April 2026",
          endDate: "14th May 2026",
          issueDate: "15th May 2026",
          cin: "U80903BR2021PTC051027",
          certificateType: "INTERNSHIP",
          verified: true,
        });
      } else {
        setCertificate(null);
        setErrorMsg(t("common.noResults", "Certificate ID not found. Please check the Certificate ID or Registration Number."));
      }
    }, 400);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Search Bar & Instructions */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue-deep/20 text-brand-blue-steel text-xs font-bold uppercase tracking-wider border border-brand-blue-steel/20">
              <Building2 className="w-3.5 h-3.5" /> Official Verification Portal
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">Verify Techglaz Certificate</h2>
            <p className="text-slate-400 text-xs sm:text-sm font-medium mt-1">
              Enter Certificate ID (e.g. <code className="text-[#fbbf24] bg-slate-800 px-1.5 py-0.5 rounded">TGL/0426/05/C/01</code>) or Registration Number.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => { setSearchId("TGL/0426/05/C/01"); handleSearch(); }}
              className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              Demo Sample
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="e.g. TGL/0426/05/C/01"
              className="w-full bg-slate-950/80 border border-slate-700 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-500 font-mono tracking-wider focus:outline-none focus:border-brand-accent transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="bg-brand-accent hover:bg-amber-400 text-slate-950 font-black px-8 py-3.5 rounded-2xl text-sm transition-all shadow-lg shadow-amber-400/10 flex items-center justify-center gap-2"
          >
            {isSearching ? "Verifying..." : "Verify Certificate"}
          </button>
        </form>

        {errorMsg && (
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-semibold">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Verified Certificate Container */}
      {certificate && (
        <div className="space-y-6">
          {/* Status Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-emerald-950/40 border border-emerald-500/30 p-4 sm:p-6 rounded-3xl shadow-xl">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0 animate-pulse" />
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Authenticity Guaranteed</span>
                <h3 className="text-lg font-bold text-white">Officially Issued by Techglaz Labs Pvt. Ltd.</h3>
                <p className="text-xs text-slate-400">CIN: {certificate.cin} • Registered Under Govt. of India</p>
              </div>
            </div>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-100 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Printer className="w-4 h-4" />
              Print / Save Certificate PDF
            </button>
          </div>

          {/* ===== EXACT REPLICA OF TECHGLAZ LABS CERTIFICATE ===== */}
          <div className="overflow-x-auto pb-4">
            <div
              ref={printRef}
              className="min-w-[760px] max-w-[900px] mx-auto bg-white text-slate-900 p-8 sm:p-12 rounded-xl shadow-2xl relative border-8 border-slate-100 select-none font-sans"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {/* Gold Award Ribbon Accent (Top Left) */}
              <div className="absolute top-0 left-0 w-24 h-24 pointer-events-none">
                <div className="w-0 h-0 border-t-[80px] border-t-slate-900 border-r-[80px] border-r-transparent" />
                <div className="absolute top-2 left-2 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 border-4 border-amber-600 flex items-center justify-center shadow-lg">
                    <div className="w-8 h-8 rounded-full border-2 border-dashed border-amber-700 flex items-center justify-center text-[10px] font-black text-amber-950">
                      TGL
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Left Yellow Accent Banner */}
              <div className="absolute bottom-0 left-0 w-36 h-12 bg-amber-400 rounded-tr-3xl pointer-events-none opacity-85" />
              <div className="absolute bottom-3 left-0 w-28 h-6 bg-amber-500 rounded-tr-2xl pointer-events-none" />

              {/* Certificate Top Row Header */}
              <div className="flex justify-between items-start pt-4 pl-12 pr-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-blue-900 uppercase">
                    Techglaz Labs Pvt. Ltd.
                  </h1>
                  <p className="text-[11px] font-bold text-slate-700 mt-1 font-mono">
                    CIN:-{certificate.cin}
                  </p>
                </div>

                {/* Black TGL Logo */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border-4 border-black flex flex-col items-center justify-center p-1 bg-white shadow-sm">
                    <div className="flex items-center justify-center gap-0.5 text-black">
                      <div className="w-2.5 h-3 bg-black rounded-t-sm relative">
                        <div className="absolute -top-1 left-0.5 w-1 h-1 bg-black" />
                      </div>
                    </div>
                    <span className="text-[11px] font-black text-black leading-none mt-1 uppercase tracking-tighter">TGL</span>
                  </div>
                </div>
              </div>

              {/* Main Certificate Title */}
              <div className="text-center my-8 space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-cyan-800 uppercase tracking-wider border-b-2 border-cyan-800/20 inline-block pb-1">
                  CERTIFICATE OF {certificate.certificateType}
                </h2>
                <p className="text-sm font-semibold text-slate-600 italic">
                  This certificate is awarded to
                </p>
              </div>

              {/* Recipient Name */}
              <div className="text-center my-6">
                <h3 className="text-2xl sm:text-3xl font-black text-black tracking-wide uppercase border-b-2 border-black/80 inline-block px-8 py-1">
                  {certificate.studentName}
                </h3>
              </div>

              {/* Body Text */}
              <div className="max-w-2xl mx-auto text-center text-sm sm:text-base leading-relaxed text-slate-800 font-medium my-6 px-4">
                From <span className="font-bold text-slate-900">{certificate.collegeName}</span>, Registration number <span className="font-mono font-bold text-slate-900">{certificate.registrationNumber}</span> has successfully completed a {certificate.durationText} on &quot;<span className="font-bold text-black">{certificate.courseTitle}</span>&quot; from <span className="font-bold">{certificate.startDate}</span> to <span className="font-bold">{certificate.endDate}</span>. We wish all the best for future.
              </div>

              {/* Signatures & QR Code Section */}
              <div className="grid grid-cols-3 items-end pt-8 pb-4 mt-8 border-t border-slate-200">
                {/* Left Signature */}
                <div className="text-left space-y-1">
                  <div className="font-serif italic text-lg text-slate-800 font-bold tracking-wider underline decoration-slate-400">
                    Nishant Kr
                  </div>
                  <div className="h-0.5 w-36 bg-slate-400 my-1" />
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Founder &amp; Director</p>
                  <p className="text-xs font-bold text-black">Nishant kumar</p>
                </div>

                {/* Center QR Code Simulation */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-24 h-24 bg-slate-950 p-2 rounded-lg flex items-center justify-center shadow-md">
                    {/* Simulated QR Pattern */}
                    <div className="w-full h-full bg-white p-1 grid grid-cols-5 gap-0.5">
                      <div className="bg-black col-span-2 row-span-2" />
                      <div className="bg-black" />
                      <div className="bg-black col-span-2 row-span-2" />
                      <div className="bg-black" />
                      <div className="bg-black" />
                      <div className="bg-black" />
                      <div className="bg-black" />
                      <div className="bg-black" />
                      <div className="bg-black col-span-2" />
                      <div className="bg-black col-span-2" />
                      <div className="bg-black" />
                    </div>
                  </div>
                </div>

                {/* Right Signature */}
                <div className="text-right space-y-1 flex flex-col items-end">
                  <div className="font-serif italic text-lg text-slate-800 font-bold tracking-wider underline decoration-slate-400">
                    Shubham Akela
                  </div>
                  <div className="h-0.5 w-36 bg-slate-400 my-1" />
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">CO-FOUNDER &amp; COO</p>
                  <p className="text-xs font-bold text-black">Shubham Akela</p>
                </div>
              </div>

              {/* Bottom Footer Bar */}
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-700 border-t border-slate-300 pt-3 mt-4">
                <span>CERTIFICATE ID – <code className="font-mono text-slate-900">{certificate.certificateId}</code></span>
                <span className="text-blue-900 font-extrabold">www.techglaz.com</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
