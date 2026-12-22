"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ExternalLink, Monitor, Sparkles } from "lucide-react";

interface LifeOsShowcaseProps {
  className?: string;
}

const screens = [
  {
    id: "live-focus",
    label: "Live Focus",
    title: "Exact Wall-Clock Focus Engine & Anti-Cheating Controls",
    caption:
      "Zero background timer drift with Start Block → Break/Pause → Resume flow, Smart Overtime Nudge (+15m Extend / Done & Next), and Completed/Up Next strips.",
    src: "/images/pages/work/life-os/live-focus.png",
    alt: "Tushar Labs Personal Life OS v3.7.0 — Live Focus timer and block execution view",
  },
  {
    id: "planner-habits",
    label: "Planner & Habits",
    title: "Task Estimates, Over-Capacity Warnings & Daily Habits",
    caption:
      "Optional task estimates (15m–2h) with automatic block over-capacity warnings, habit streaks, and Kal Ka #1 Priority planning.",
    src: "/images/pages/work/life-os/planner-habits.png",
    alt: "Tushar Labs Personal Life OS v3.7.0 — Daily Planner and Habits tracker",
  },
  {
    id: "auto-tracker",
    label: "Auto Tracker",
    title: "Automated Proof-of-Work & Time Audit",
    caption:
      "Automatic activity & session logging with proof-of-work verification and early-finish checks so discipline stays real.",
    src: "/images/pages/work/life-os/auto-tracker.png",
    alt: "Tushar Labs Personal Life OS v3.7.0 — Auto Tracker and session analytics",
  },
  {
    id: "diary-sop",
    label: "Diary & SOP",
    title: "Daily Reflection Diary, SOPs & Hinglish/English Onboarding",
    caption:
      "Structured daily reflection, personal SOP playbooks, international timezone auto-detection, and offline-first local storage.",
    src: "/images/pages/work/life-os/diary-sop.png",
    alt: "Tushar Labs Personal Life OS v3.7.0 — Diary and SOP knowledge base",
  },
];

export default function LifeOsShowcase({ className = "" }: LifeOsShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screens[activeIndex];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-[#07090E] p-3 sm:p-6 lg:p-10 shadow-2xl ${className}`}
    >
      {/* Ambient cinematic lighting */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-80"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(255, 107, 0, 0.16), transparent 55%),
            radial-gradient(circle at 80% 70%, rgba(16, 185, 129, 0.12), transparent 50%),
            radial-gradient(circle at 50% 90%, rgba(11, 37, 69, 0.35), transparent 55%)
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
            Real Desktop App Screenshots · v3.7.0
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {screens.map((screen, idx) => (
            <button
              key={screen.id}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full border px-2.5 py-1 font-mono text-[10px] sm:text-[11px] backdrop-blur-md transition-all ${
                idx === activeIndex
                  ? "border-primary bg-primary/20 text-white font-semibold"
                  : "border-white/10 bg-white/5 text-white/70 hover:border-white/30 hover:bg-white/10 hover:text-white"
              }`}
            >
              {screen.label}
            </button>
          ))}

          <a
            href="https://lifeos.tusharlabs.in"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] sm:text-[11px] font-medium text-primary backdrop-blur-md transition-all hover:bg-primary hover:text-white"
          >
            <span>Live Platform</span>
            <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </a>
        </div>
      </div>

      {/* Desktop App Window Frame */}
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0C0F16] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
          {/* Window Title Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121620] px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] sm:text-xs text-white/60">
                <Monitor className="h-3 w-3 text-primary" />
                <span>Personal Life OS — {current.label}</span>
              </span>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
              <Sparkles className="h-3 w-3" />
              <span>Windows .exe + PWA · Offline-First</span>
            </span>
          </div>

          {/* Real Screenshot */}
          <div className="relative aspect-[16/10] w-full bg-[#07090E]">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              className="object-contain object-center"
              priority={activeIndex === 0}
              sizes="(max-width: 1280px) 100vw, 1024px"
            />
          </div>
        </div>

        {/* Active Screen Caption */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div>
            <p className="font-mono text-xs font-semibold text-white">
              {current.title}
            </p>
            <p className="text-xs text-white/65 mt-0.5 max-w-3xl">
              {current.caption}
            </p>
          </div>
          <span className="font-mono text-[11px] text-primary shrink-0">
            0{activeIndex + 1} / 0{screens.length}
          </span>
        </div>
      </div>
    </div>
  );
}
