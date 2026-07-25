"use client";

import React from "react";

const HackathonBanner = () => {
  return (
    <div className="relative w-full h-[10rem] bg-gradient-to-br from-[#0a0000] via-[#1a0000] to-[#2a0000] overflow-hidden flex items-center justify-center border-b-2 border-red-700">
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

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Montserrat:ital,wght@0,900;1,900&display=swap');
        
        @keyframes scrollRightToLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scrollRightToLeft 80s linear infinite; /* SLOWED DOWN speed further */
          width: max-content;
        }
        .font-techglaz {
          font-family: 'Montserrat', sans-serif;
        }
        .font-hackfest {
          font-family: 'Permanent Marker', cursive;
        }
      `}</style>
      
      {/* Marquee Container */}
      <div className="w-full flex overflow-hidden whitespace-nowrap z-20">
        <div className="flex animate-scroll transition-transform">
          {/* Repeat content for infinite effect */}
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 text-white tracking-widest pl-12 md:pl-24">
              <span className="text-4xl md:text-5xl font-techglaz font-black italic drop-shadow-[0_4px_8px_rgba(255,0,0,0.6)]">
                TECHGLAZ
              </span>
              <span className="text-5xl md:text-7xl font-hackfest text-white drop-shadow-[0_0px_10px_rgba(255,255,255,0.2)] transform -rotate-2">
                HACKFEST <span className="text-red-500">2026</span>
              </span>
              <div className="flex flex-col ml-4 justify-center">
                <span className="text-xl md:text-2xl text-gray-200 font-techglaz font-bold uppercase tracking-widest leading-none drop-shadow-md">
                  07 - 08 AUGUST
                </span>
                <span className="text-sm md:text-base text-red-500 font-bold uppercase tracking-[0.2em] leading-none mt-1">
                  National Hackathon
                </span>
              </div>
              
              {/* Tech/Cyber themed separator icon */}
              <span className="mx-6 text-red-600/80">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HackathonBanner;
