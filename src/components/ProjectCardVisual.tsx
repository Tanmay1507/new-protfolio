import { ProjectItem } from '../data/resume';

export function ProjectCardVisual({ project }: { project: ProjectItem }) {
  if (project.previewVariant === 'dark-grid') {
    return (
      <div className="relative h-48 w-full overflow-hidden bg-[#0E0E0E] border border-white/10 p-5 flex flex-col justify-between group-hover:border-[#EF232C]/70 transition-all duration-300">
        {/* Subtle hover sheen */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#D91E26]/0 via-[#D91E26]/0 to-[#EF232C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
            <span>gemini-2.5 ⇄ openrouter</span>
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

  if (project.previewVariant === 'light-editorial') {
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
