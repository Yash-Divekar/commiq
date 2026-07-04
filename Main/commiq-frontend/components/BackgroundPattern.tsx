"use client";

import React from "react";
import usePrefersReducedMotion from "@/components/usePrefersReducedMotion";

export default function BackgroundPattern({ className = "" }: { className?: string }) {
  const prefersReduced = usePrefersReducedMotion();

  // Gentle animated waves using CSS keyframes but disabled when user prefers reduced motion
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <svg
        className="w-full h-full opacity-10 dark:opacity-6"
        preserveAspectRatio="none"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <g>
          <path
            d="M0,96L80,122.7C160,149,320,203,480,213.3C640,224,800,192,960,160C1120,128,1280,96,1360,80L1440,64L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            fill="url(#g1)"
            className={prefersReduced ? "" : "animate-wave-1"}
          />
          <path
            d="M0,160L80,149.3C160,139,320,117,480,112C640,107,800,117,960,144C1120,171,1280,213,1360,234.7L1440,256L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
            fill="#8b5cf6"
            opacity="0.025"
            className={prefersReduced ? "" : "animate-wave-2"}
          />
        </g>
      </svg>

      <style jsx>{`
        @keyframes wave1 { 0% { transform: translateX(0px) translateY(0px) } 50% { transform: translateX(-20px) translateY(6px) } 100% { transform: translateX(0px) translateY(0px) } }
        @keyframes wave2 { 0% { transform: translateX(0px) translateY(0px) } 50% { transform: translateX(18px) translateY(-4px) } 100% { transform: translateX(0px) translateY(0px) } }
        .animate-wave-1 { animation: wave1 8s ease-in-out infinite; }
        .animate-wave-2 { animation: wave2 10s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
