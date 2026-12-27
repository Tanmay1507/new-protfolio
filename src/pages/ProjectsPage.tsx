import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/resume';
import { ProjectCardVisual } from '../components/ProjectCardVisual';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['ALL', 'AI / LLM', 'FULL-STACK', 'TOOLS & APPS'] as const;
type FilterType = (typeof FILTERS)[number];

function matchesFilter(project: ProjectItem, filter: FilterType) {
  if (filter === 'ALL') return true;
  if (filter === 'AI / LLM') {
    return (
      project.id === 'pithra' ||
      project.id === 'vscode-fork' ||
      project.id === 'jarvis' ||
      project.id === 'ai-quiz'
    );
  }
  if (filter === 'FULL-STACK') {
    return (
      project.id === 'pithra' ||
      project.id === 'ai-quiz' ||
      project.id === 'e2ee-chat' ||
      project.id === 'college-erp'
    );
  }
  if (filter === 'TOOLS & APPS') {
    return (
      project.id === 'vscode-fork' ||
      project.id === 'jarvis' ||
      project.id === 'stock-market' ||
      project.id === 'chrome-home'
    );
  }
  return true;
}

export function ProjectsPage({
  onSelectProject,
}: {
  onSelectProject: (project: ProjectItem) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [showAll, setShowAll] = useState(false);
  const filtered = PROJECTS.filter((p) => matchesFilter(p, activeFilter));
  const visibleProjects = showAll ? filtered : filtered.slice(0, 3);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gsap-project-card',
        { opacity: 0, y: 50, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-projects-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="min-h-[calc(100vh-73px)] flex flex-col justify-center px-6 md:px-12 xl:px-16 py-16 border-b border-white/[0.08]"
    >
      {/* Section Header */}
      <div
        ref={headerRef}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8"
      >
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
            02 // SELECTED ENGINEERING WORK
          </div>
          <h2 className="mt-2 font-display text-5xl md:text-7xl tracking-wide uppercase text-white leading-none">
            PROJECTS
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            Production AI agent harnesses, custom IDE tooling with automated CI/CD, and speech-driven
            desktop automation. Click any project for full architecture details.
          </p>
        </div>

        <a
          href={PROFILE.contact.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-[11px] tracking-[0.18em] uppercase text-neutral-300 hover:border-[#EF232C] hover:text-white transition-colors self-start md:self-auto"
        >
          <span>GitHub Profile</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#EF232C]" />
        </a>
      </div>

      {/* Filter Bar */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase border transition-colors ${
                active
                  ? 'bg-[#D91E26] border-[#D91E26] text-white'
                  : 'border-white/15 text-neutral-400 hover:border-white/40 hover:text-white'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Detailed Project Cards */}
      <div className="gsap-projects-grid mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => (
          <div
            key={project.id}
            className={`gsap-project-card gsap-project-card-${idx} group flex flex-col justify-between border border-white/[0.08] bg-white/[0.01] hover:border-[#EF232C]/60 transition-colors`}
          >
            <div>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="w-full text-left focus:outline-none"
              >
                <ProjectCardVisual project={project} />
              </button>

              <div className="p-5">
                <div className="flex items-baseline justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-2xl text-[#EF232C]">{project.index}</span>
                    <h3 className="font-display text-2xl tracking-wide uppercase text-white">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-[10px] tracking-[0.14em] uppercase text-neutral-500">
                    {project.accentLabel}
                  </span>
                </div>

                <p className="mt-2.5 text-xs text-neutral-300 leading-relaxed">{project.tagline}</p>

                <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                  {project.highlights.slice(0, 2).map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px] text-neutral-400">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#EF232C] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-2">
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/10 bg-white/[0.02] px-2 py-0.5 text-[10px] uppercase tracking-wider text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="w-full flex items-center justify-between border-t border-white/[0.08] pt-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-neutral-300 hover:text-[#EF232C] transition-colors"
              >
                <span>Inspect Architecture</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Read More / Show Less Toggle */}
      {filtered.length > 3 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-3 border border-white/15 hover:border-[#EF232C] bg-white/[0.02] hover:bg-[#D91E26]/10 px-6 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-white transition-colors"
          >
            <span>
              {showAll ? 'Show Less' : `Read More Projects (${filtered.length - 3} more)`}
            </span>
            <ArrowRight
              className={`h-3.5 w-3.5 text-[#EF232C] transition-transform duration-300 ${
                showAll ? '-rotate-90' : 'rotate-90'
              }`}
            />
          </button>
        </div>
      )}
    </section>
  );
}
