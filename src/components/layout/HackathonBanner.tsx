"use client";

import React from "react";


const HackathonBanner = () => {
  return (
    <div className="relative w-full h-[10rem] bg-gradient-to-r from-red-600 via-red-500 to-blue-700 overflow-hidden flex items-center justify-center border-b-4 border-yellow-400">
      {/* Spiderman Web Pattern using SVG */}
      <div 
        className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10 L 90 90 M 10 90 L 90 10 M 50 10 L 50 90 M 10 50 L 90 50' stroke='white' stroke-width='2' fill='none' /%3E%3Ccircle cx='50' cy='50' r='20' stroke='white' stroke-width='2' fill='none' /%3E%3Ccircle cx='50' cy='50' r='40' stroke='white' stroke-width='2' fill='none' /%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px'
        }}
      />
      
      {/* Diagonal cuts / Spiderman theme accents */}
      <div className="absolute top-0 left-0 w-32 h-full bg-blue-900 skew-x-[-30deg] -translate-x-10 border-r-4 border-blue-500 z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-blue-900 skew-x-[30deg] translate-x-10 border-l-4 border-blue-500 z-10" />

      <style>{`
        @keyframes scrollRightToLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scrollRightToLeft 20s linear infinite;
          width: max-content;
        }
      `}</style>
      
      {/* Marquee Container */}
      <div className="w-full flex overflow-hidden whitespace-nowrap z-20">
        <div className="flex animate-scroll transition-transform">
          {/* Repeat content for infinite effect */}
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 text-white uppercase font-black italic tracking-widest pl-8 md:pl-16">
              <span className="text-4xl md:text-5xl drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                TECHGLAZ <span className="text-yellow-400">HACKFEST</span> 2026
              </span>
              <span className="text-2xl md:text-3xl text-white ml-2 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
                07 - 08 AUGUST
              </span>
              <span className="mx-4 text-3xl">🕸️</span>
            </div>
          ))}
        </div>
      </div>

      {/* Spider icon at center absolute */}
      <div className="absolute bottom-2 right-10 z-30 opacity-70">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white drop-shadow-md">
          <path d="M12 12m-3 0a3 3 0 1 0 6 0 3 3 0 1 0 -6 0"/>
          <path d="M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0 -4 0"/>
          <path d="M16.5 7.5l2.5 -2.5"/>
          <path d="M7.5 7.5l-2.5 -2.5"/>
          <path d="M16.5 16.5l2.5 2.5"/>
          <path d="M7.5 16.5l-2.5 2.5"/>
          <path d="M12 6v-4"/>
          <path d="M12 18v4"/>
        </svg>
      </div>
    </div>
  );
};

export default HackathonBanner;
