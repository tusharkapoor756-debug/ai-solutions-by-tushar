"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Play, Pause, RotateCcw, Smartphone, Laptop } from "lucide-react";

interface FlauraShowcaseProps {
  className?: string;
}

export default function FlauraShowcase({ className = "" }: FlauraShowcaseProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const togglePlayPause = () => setIsPaused((prev) => !prev);
  const resetAnimation = () => {
    setResetKey((prev) => prev + 1);
    setIsPaused(false);
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#07090E] p-3 sm:p-6 lg:p-10 shadow-2xl ${className}`}
    >
      {/* Ambient cinematic lighting */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-80"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 30%, rgba(255, 107, 0, 0.15), transparent 55%),
            radial-gradient(circle at 80% 60%, rgba(180, 130, 80, 0.14), transparent 50%),
            radial-gradient(circle at 15% 75%, rgba(11, 37, 69, 0.35), transparent 55%)
          `,
        }}
      />

      {/* Subtle background tech grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header control bar */}
      <div className="relative z-10 mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-white/70">
            Real Website Scroll Simulation
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={togglePlayPause}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] text-white/80 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            {isPaused ? (
              <>
                <Play className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-primary" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-primary" />
                <span>Pause</span>
              </>
            )}
          </button>

          <button
            onClick={resetAnimation}
            title="Reset scroll to top"
            aria-label="Reset scroll to top"
            className="flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 text-white/70 backdrop-blur-md transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
          </button>

          <a
            href="https://flaura-candles.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-medium text-primary backdrop-blur-md transition-all hover:bg-primary hover:text-white"
          >
            <span>Live Site</span>
            <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </a>
        </div>
      </div>

      {/* 1. MOBILE-ONLY LUXURY PRESENTATION */}
      <div className="block sm:hidden relative z-10 w-full py-2">
        <div
          key={`mobile-${resetKey}`}
          className={`mx-auto w-[82%] max-w-[280px] transition-transform duration-500 ${
            isPaused ? "animation-is-paused" : ""
          }`}
        >
          <div className="relative rounded-[32px] border-[4px] border-[#383D48] bg-[#0E1015] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(255,107,0,0.2)]">
            <div className="absolute top-2.5 left-1/2 z-40 h-3.5 w-18 -translate-x-1/2 rounded-full bg-black flex items-center justify-end pr-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1b233d] border border-white/20" />
            </div>

            <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[26px] bg-[#07090D] shadow-inner select-none">
              <div className="estora-scroll-mobile w-full will-change-transform">
                <Image
                  src="/images/pages/work/flaura-mobile-full.png"
                  alt="Flaura Candles Live Website Mobile View"
                  width={450}
                  height={8000}
                  className="w-full h-auto block"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[10px] text-white/40">
            <Smartphone className="h-3 w-3" />
            <span>Mobile Storefront</span>
          </div>
        </div>
      </div>

      {/* 2. DESKTOP + OVERLAPPING MOBILE DUAL-DEVICE PRESENTATION */}
      <div
        key={`desktop-${resetKey}`}
        className={`hidden sm:block relative z-10 w-full pb-4 lg:pb-8 ${
          isPaused ? "animation-is-paused" : ""
        }`}
      >
        <div className="relative mx-auto max-w-[960px]">
          {/* MacBook Pro Frame */}
          <div className="relative mx-auto w-[92%] lg:w-[88%] rounded-t-2xl border-[3px] border-[#2C313A] bg-[#0E1015] p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#07090D] select-none">
              <div className="estora-scroll-desktop w-full will-change-transform">
                <Image
                  src="/images/pages/work/flaura-desktop-full.jpg"
                  alt="Flaura Candles Live Website Desktop View"
                  width={1440}
                  height={8000}
                  className="w-full h-auto block"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>
          <div className="mx-auto h-3 w-[98%] lg:w-[94%] rounded-b-xl bg-gradient-to-b from-[#343942] to-[#1D2026] shadow-xl" />

          {/* Overlapping iPhone Mockup */}
          <div className="absolute -bottom-2 right-0 lg:right-2 z-30 w-[24%] max-w-[210px]">
            <div className="relative rounded-[28px] border-[3px] border-[#383D48] bg-[#0E1015] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_30px_rgba(255,107,0,0.2)]">
              <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[22px] bg-[#07090D] select-none">
                <div className="estora-scroll-mobile w-full will-change-transform">
                  <Image
                    src="/images/pages/work/flaura-mobile-full.png"
                    alt="Flaura Candles Live Website Mobile View"
                    width={450}
                    height={8000}
                    className="w-full h-auto block"
                    priority
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 font-mono text-[11px] text-white/40">
          <span className="flex items-center gap-1.5">
            <Laptop className="h-3.5 w-3.5" />
            <span>Desktop Storefront</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5" />
            <span>Mobile Storefront</span>
          </span>
        </div>
      </div>
    </div>
  );
}
