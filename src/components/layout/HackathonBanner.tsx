"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

const HackathonBanner = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  return (
    <>
      <div 
        className="relative w-full h-[6rem] md:h-[10rem] bg-gradient-to-br from-[#0a0000] via-[#1a0000] to-[#2a0000] overflow-hidden flex items-center justify-center border-b-2 border-red-700"
      >
        {/* Background Dots Pattern (matching the poster's red dots) */}
        <div 
          className="absolute inset-0 opacity-40" 
          style={{
            backgroundImage: `radial-gradient(#ff0000 1.5px, transparent 1.5px)`,
            backgroundSize: '25px 25px'
          }}
        />
        
        {/* Diagonal red/black cuts for tech vibe */}
        <div className="absolute top-0 left-0 w-48 h-full bg-black/80 skew-x-[-30deg] -translate-x-16 border-r-2 border-red-900/50 z-10" />
        <div className="absolute top-0 right-0 w-48 h-full bg-black/80 skew-x-[30deg] translate-x-16 border-l-2 border-red-900/50 z-10" />

        {/* Marquee Container */}
        <div className="w-full flex overflow-hidden whitespace-nowrap z-20">
          <div className="flex animate-scroll transition-transform">
            {/* Repeat content for infinite effect */}
            {[...Array(20)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 md:gap-6 text-white tracking-widest pl-8 md:pl-24">
                <span className="text-3xl md:text-5xl font-techglaz font-black italic drop-shadow-[0_4px_8px_rgba(255,0,0,0.6)]">
                  TECHGLAZ
                </span>
                <span className="text-4xl md:text-7xl font-hackfest text-white drop-shadow-[0_0px_10px_rgba(255,255,255,0.2)] transform -rotate-2">
                  HACKFEST <span className="text-red-500">2026</span>
                </span>
                <div className="flex flex-col ml-2 md:ml-4 justify-center">
                  <span className="text-lg md:text-2xl text-gray-200 font-techglaz font-bold uppercase tracking-widest leading-none drop-shadow-md">
                    07 - 08 AUGUST
                  </span>
                  <span className="text-xs md:text-base text-red-500 font-bold uppercase tracking-[0.2em] leading-none mt-1">
                    National Hackathon
                  </span>
                </div>
                
                {/* Tech/Cyber themed separator icon */}
                <span className="mx-4 md:mx-6 text-red-600/80">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-9 md:h-9 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clickable Overlay to open Preview Modal */}
        <div 
          onClick={() => setIsPreviewOpen(true)}
          className="absolute inset-0 z-[25] block cursor-pointer bg-transparent"
          aria-label="View Hackathon Poster"
        />

        {/* Action Buttons Background Overlay to hide running text */}
        <div className="absolute right-0 top-0 bottom-0 z-30 flex items-center justify-center pl-10 md:pl-20 pr-4 md:pr-8 bg-gradient-to-l from-[#050000] via-[#050000]/95 to-transparent pointer-events-none">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 pointer-events-auto">
            <a 
              href="/images/paymentQR.jpeg"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold uppercase px-5 py-2 text-[10px] md:text-sm md:px-8 md:py-3.5 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)] hover:shadow-[0_0_30px_rgba(220,38,38,0.8)] transition-all hover:-translate-y-1 whitespace-nowrap overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10">Payment QR</span>
            </a>
            <a 
              href="https://forms.gle/spd2TfBgGxAtWMny5"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="group relative bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] hover:from-[#fcd34d] hover:to-[#fbbf24] text-slate-900 font-extrabold uppercase px-5 py-2 text-[10px] md:text-sm md:px-8 md:py-3.5 rounded-full shadow-[0_0_20px_rgba(245,184,79,0.5)] hover:shadow-[0_0_30px_rgba(245,184,79,0.8)] transition-all hover:-translate-y-1 whitespace-nowrap overflow-hidden [animation:pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]"
            >
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center gap-1">
                Apply Now
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-1 transition-all duration-300"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Image Preview Modal */}
      {isPreviewOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <button 
            onClick={() => setIsPreviewOpen(false)}
            className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/10 hover:bg-white/25 text-white p-2 md:p-3 rounded-full transition-colors z-[110]"
            aria-label="Close Preview"
          >
            <X className="w-6 h-6 md:w-8 md:h-8" />
          </button>
          
          <div 
            className="relative max-w-[90vw] max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl shadow-red-900/30"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image frame
          >
            <img 
              src="/hackthon_poster.png" 
              alt="Techglaz Hackfest 2026 Poster" 
              className="w-auto h-auto max-w-full max-h-[90vh] object-contain rounded-2xl border border-white/10"
            />
          </div>
          
          {/* Click background to close explicitly bound */}
          <div 
            className="absolute inset-0 z-[105]" 
            onClick={() => setIsPreviewOpen(false)} 
          />
        </div>
      )}
    </>
  );
};

export default HackathonBanner;
