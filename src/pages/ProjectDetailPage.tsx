import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resume';
import { ProjectCardVisual } from '../components/ProjectCardVisual';

const easeEditorial = [0.22, 1, 0.36, 1] as const;

export function ProjectDetailPage({
  project,
  onBack,
  onSelectProject,
}: {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (project: ProjectItem) => void;
}) {
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  return (
    <motion.article
      key={project.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: easeEditorial }}
      className="min-h-[calc(100vh-130px)] flex flex-col justify-between px-6 md:px-12 xl:px-16 py-10 md:py-14"
    >
      <div>
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-[#EF232C] group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Projects</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-[11px] font-mono tracking-[0.18em] text-[#EF232C]">
              {project.index} / 0{PROJECTS.length}
            </span>
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#D91E26] hover:bg-[#EF232C] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Hero Title & Metadata */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
              {project.subtitle}
            </div>
            <h1 className="mt-3 font-display text-5xl sm:text-7xl md:text-8xl tracking-wide uppercase text-white leading-[0.9]">
              {project.title}
            </h1>
            <p className="mt-5 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
              {project.tagline}
            </p>

            {/* Engineering Highlights */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
                ENGINEERING HIGHLIGHTS
              </div>
              <div className="mt-4 space-y-3.5">
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-neutral-300 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-[#EF232C] shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
                TECH STACK
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Showcase Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-white/15 p-2 bg-white/[0.01]">
              <ProjectCardVisual project={project} />
            </div>
            <div className="border border-white/[0.08] bg-white/[0.01] p-5 flex items-center justify-between">
              <div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-neutral-500">
                  HIGHLIGHT TAG
                </div>
                <div className="mt-1 text-xs font-bold tracking-[0.16em] uppercase text-[#EF232C]">
                  {project.accentLabel}
                </div>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] tracking-[0.16em] uppercase text-neutral-300 hover:text-white inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 hover:border-[#EF232C] transition-colors"
              >
                <span>Source Code</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#EF232C]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Previous / Next Project Navigation */}
      <div className="mt-14 pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onSelectProject(prevProject)}
          className="group flex items-center justify-between border border-white/[0.08] p-5 text-left hover:border-[#EF232C]/60 transition-colors"
        >
          <div className="flex items-center gap-3">
            <ArrowLeft className="h-4 w-4 text-neutral-500 group-hover:text-white group-hover:-translate-x-1 transition-all" />
            <div>
              <div className="text-[10px] tracking-[0.18em] uppercase text-neutral-500">
                Previous Project
              </div>
              <div className="mt-0.5 font-display text-2xl tracking-wide uppercase text-white group-hover:text-[#EF232C] transition-colors">
                {prevProject.index} · {prevProject.title}
              </div>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectProject(nextProject)}
          className="group flex items-center justify-between border border-white/[0.08] p-5 text-right hover:border-[#EF232C]/60 transition-colors"
        >
          <div className="w-full flex items-center justify-end gap-3">
            <div>
              <div className="text-[10px] tracking-[0.18em] uppercase text-neutral-500">
                Next Project
              </div>
              <div className="mt-0.5 font-display text-2xl tracking-wide uppercase text-white group-hover:text-[#EF232C] transition-colors">
                {nextProject.index} · {nextProject.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </button>
      </div>
    </motion.article>
  );
}
