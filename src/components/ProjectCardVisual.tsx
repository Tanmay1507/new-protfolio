import { Lock, Search, Users } from 'lucide-react';
import { ProjectItem } from '../data/resume';

export function ProjectCardVisual({ project }: { project: ProjectItem }) {
  // 01: Pithra — Concentric AI Routing Core
  if (project.id === 'pithra') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#0E0E0E] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-[#EF232C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
          <span>{project.previewSub}</span>
          <span className="text-[#EF232C] font-semibold">{project.accentLabel}</span>
        </div>
        <div className="relative z-10">
          <div className="font-display text-4xl tracking-wider text-white leading-none group-hover:translate-x-1 transition-transform duration-300">
            {project.previewHeadline}
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px] font-mono text-neutral-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EF232C] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EF232C]" />
            </span>
            <span>gemini ⇄ openrouter</span>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 rounded-full border border-[#D91E26]/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-45 transition-transform duration-700">
          <div className="h-24 w-24 rounded-full border border-white/10 flex items-center justify-center">
            <div className="h-10 w-10 rounded-full bg-[#D91E26]/20 border border-[#EF232C]/50" />
          </div>
        </div>
      </div>
    );
  }

  // 02: MyCode IDE — Warm Paper + Floating IDE Window
  if (project.id === 'vscode-fork') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#EAE6E1] text-[#111111] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-600 uppercase font-semibold">
          <span>{project.previewSub}</span>
          <span className="text-[#B91C1C]">{project.accentLabel}</span>
        </div>
        <div className="flex items-end justify-between gap-2">
          <div className="whitespace-pre-line font-sans font-bold text-xl leading-[1.1] tracking-tight text-[#111111] group-hover:translate-x-1 transition-transform duration-300">
            {project.previewHeadline}
          </div>
          <div className="w-24 h-20 bg-[#141414] rounded-sm p-2 shadow-xl flex flex-col justify-between shrink-0 group-hover:-translate-y-1.5 group-hover:rotate-2 transition-transform duration-300">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EF232C]" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-600" />
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-600" />
            </div>
            <div className="space-y-1">
              <div className="h-1 w-14 bg-neutral-500 rounded group-hover:w-16 transition-all duration-300" />
              <div className="h-1 w-10 bg-[#EF232C] rounded group-hover:w-14 transition-all duration-500" />
              <div className="h-1 w-12 bg-neutral-600 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 03: Jarvis — Crimson Split + Voice Equalizer Bars
  if (project.id === 'jarvis') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#0F0F0F] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#7A1117]/75 via-[#450A0D]/30 to-transparent group-hover:from-[#9E161E]/85 transition-colors duration-500" />
        <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>{project.previewSub}</span>
          <span className="text-[#EF232C] font-semibold">{project.accentLabel}</span>
        </div>
        <div className="relative z-10 flex items-end justify-between">
          <div className="whitespace-pre-line font-display text-3xl leading-[0.92] tracking-wide text-white group-hover:translate-x-1 transition-transform duration-300">
            {project.previewHeadline}
          </div>
          <div className="flex items-end gap-1 h-12 pb-1">
            {[45, 80, 100, 60, 90, 50, 75].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%`, animationDelay: `${i * 0.14}s` }}
                className="w-1.5 bg-[#EF232C] rounded-full opacity-90 animate-eq"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 04: AI Quiz Contest — Live Leaderboard & Podium
  if (project.id === 'ai-quiz') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#0B0D10] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>{project.previewSub}</span>
          <span className="inline-flex items-center gap-1.5 text-[#EF232C] font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EF232C] animate-pulse" />
            {project.accentLabel}
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div className="whitespace-pre-line font-display text-3xl leading-[0.92] tracking-wide text-white">
            {project.previewHeadline}
          </div>
          {/* Mini Live Leaderboard Podium */}
          <div className="flex items-end gap-1.5 h-16 shrink-0">
            <div className="w-6 h-10 bg-white/10 border border-white/15 flex items-center justify-center text-[9px] font-mono text-neutral-300">
              #2
            </div>
            <div className="w-6 h-16 bg-[#D91E26] border border-[#EF232C] flex items-center justify-center text-[10px] font-bold font-mono text-white group-hover:h-[68px] transition-all">
              #1
            </div>
            <div className="w-6 h-7 bg-white/10 border border-white/15 flex items-center justify-center text-[9px] font-mono text-neutral-400">
              #3
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 05: E2EE Chat App — Encrypted Chat Bubbles + Lock Shield
  if (project.id === 'e2ee-chat') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#121212] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>{project.previewSub}</span>
          <span className="inline-flex items-center gap-1 text-[#EF232C] font-semibold">
            <Lock className="h-3 w-3" />
            {project.accentLabel}
          </span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="whitespace-pre-line font-sans font-bold text-lg leading-[1.15] text-white">
            {project.previewHeadline}
          </div>
          {/* Encrypted Chat Bubble Stack */}
          <div className="w-28 space-y-1.5 shrink-0">
            <div className="bg-white/10 border border-white/10 px-2.5 py-1.5 text-[9px] font-mono text-neutral-400 truncate">
              AES-256::9f8a...
            </div>
            <div className="bg-[#D91E26]/20 border border-[#EF232C]/50 px-2.5 py-1.5 text-[9px] font-mono text-white ml-3 truncate group-hover:translate-x-1 transition-transform">
              Hello, verified ✓
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 06: College & Staff Management — Institutional ERP Bento Grid
  if (project.id === 'college-erp') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-[#141414] via-[#0C0C0C] to-[#260709] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>{project.previewSub}</span>
          <span className="text-[#EF232C] font-semibold">{project.accentLabel}</span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="whitespace-pre-line font-display text-3xl leading-[0.92] tracking-wide text-white">
            {project.previewHeadline}
          </div>
          {/* Mini ERP Dashboard Cards */}
          <div className="grid grid-cols-2 gap-1.5 w-24 shrink-0">
            <div className="h-9 bg-white/[0.05] border border-white/10 p-1.5 flex flex-col justify-between">
              <Users className="h-2.5 w-2.5 text-[#EF232C]" />
              <div className="h-1 w-6 bg-white/40" />
            </div>
            <div className="h-9 bg-[#D91E26]/20 border border-[#EF232C]/40 p-1.5 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-white">ERP</span>
              <div className="h-1 w-5 bg-[#EF232C]" />
            </div>
            <div className="col-span-2 h-6 bg-white/[0.04] border border-white/10 px-1.5 flex items-center justify-between">
              <span className="h-1 w-10 bg-neutral-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 07: Stock Market — Candlestick & Trendline Chart
  if (project.id === 'stock-market') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#0A0C0E] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
          <span>{project.previewSub}</span>
          <span className="text-emerald-400 font-mono font-semibold">+4.82% ▲</span>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div className="whitespace-pre-line font-display text-3xl leading-[0.92] tracking-wide text-white">
            {project.previewHeadline}
          </div>
          {/* SVG Stock Trendline */}
          <svg
            viewBox="0 0 110 50"
            className="w-28 h-14 shrink-0 overflow-visible"
            aria-hidden="true"
          >
            <polyline
              fill="none"
              stroke="#EF232C"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="4,42 24,34 38,38 56,20 72,26 92,10 106,6"
            />
            <circle cx="106" cy="6" r="3" fill="#EF232C" />
          </svg>
        </div>
      </div>
    );
  }

  // 08: Chrome Home Screen — Browser Startpage Window
  return (
    <div className="relative h-48 w-full overflow-hidden bg-[#EAE6E1] text-[#111111] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
      <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-neutral-600 uppercase font-semibold">
        <span>{project.previewSub}</span>
        <span className="text-[#B91C1C]">{project.accentLabel}</span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="whitespace-pre-line font-sans font-bold text-lg leading-[1.1] tracking-tight text-[#111111]">
          {project.previewHeadline}
        </div>
        {/* Browser New-Tab Mockup */}
        <div className="w-28 h-20 bg-[#141414] rounded-sm p-2 shadow-xl flex flex-col justify-between shrink-0 group-hover:-translate-y-1 transition-transform">
          <div className="flex items-center gap-1 bg-white/10 rounded-sm px-1.5 py-0.5">
            <Search className="h-2 w-2 text-[#EF232C]" />
            <div className="h-1 w-12 bg-neutral-500 rounded" />
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className="h-4 bg-white/10 rounded-[2px]" />
            <div className="h-4 bg-[#D91E26]/70 rounded-[2px]" />
            <div className="h-4 bg-white/10 rounded-[2px]" />
            <div className="h-4 bg-white/10 rounded-[2px]" />
            <div className="h-4 bg-white/10 rounded-[2px]" />
            <div className="h-4 bg-white/10 rounded-[2px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
