"use client";

import React from "react";

const HackathonBanner = () => {
  return (
    <div className="relative w-full h-[6rem] md:h-[10rem] bg-gradient-to-br from-[#0a0000] via-[#1a0000] to-[#2a0000] overflow-hidden flex items-center justify-center border-b-2 border-red-700">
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

      {/* Action Buttons */}
      <div className="absolute right-4 md:right-8 z-30 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 h-full pb-1 md:pb-0">
        <a 
          href="/images/paymentQR.jpeg"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 hover:bg-red-500 text-white font-extrabold uppercase px-4 py-1.5 text-[10px] md:text-sm md:px-6 md:py-3 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)] transition-transform hover:scale-105 whitespace-nowrap"
        >
          Payment QR
        </a>
        <a 
          href="https://forms.gle/spd2TfBgGxAtWMny5"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#fbbf24] hover:bg-yellow-500 text-slate-900 font-extrabold uppercase px-4 py-1.5 text-[10px] md:text-sm md:px-6 md:py-3 rounded-full shadow-[0_0_15px_rgba(245,184,79,0.4)] transition-transform hover:scale-105 whitespace-nowrap"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
};

export default HackathonBanner;
