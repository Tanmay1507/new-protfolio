import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, Sparkles, X } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from './data/resume';
import { BotGuideDock } from './components/BotGuideDock';
import { HomePage, PageId } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS: { id: PageId; num: string; label: string }[] = [
  { id: 'home', num: '01', label: 'HOME' },
  { id: 'projects', num: '02', label: 'PROJECTS' },
  { id: 'experience', num: '03', label: 'EXPERIENCE' },
  { id: 'contact', num: '04', label: 'CONTACT' },
];

function getProjectFromHash(): ProjectItem | null {
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const id = hash.replace('#project/', '');
    return PROJECTS.find((p) => p.id === id) ?? null;
  }
  return null;
}

export function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(getProjectFromHash);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const progressBarRef = useRef<HTMLDivElement>(null);

  const openProjectPage = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveSection('projects');
    window.history.pushState(null, '', `#project/${project.id}`);
  };

  const closeProjectPage = () => {
    setSelectedProject(null);
    window.history.pushState(null, '', '#projects');
    requestAnimationFrame(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const scrollToSection = (id: PageId) => {
    setMobileMenuOpen(false);
    if (selectedProject) {
      setSelectedProject(null);
      window.history.pushState(null, '', `#${id}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Sync browser Back/Forward with #project/<id>
  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // GSAP global scroll progress bar
  useEffect(() => {
    if (selectedProject) return;
    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, [selectedProject]);

  // Scroll-spy to highlight active section in navbar as you scroll
  useEffect(() => {
    if (selectedProject) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as PageId);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [selectedProject]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#090909] text-white grain-overlay flex flex-col">
      {/* Subtle interactive mouse spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(239, 35, 44, 0.055), transparent 65%)`,
        }}
      />

      <div className="relative z-10 w-full flex-1 flex flex-col">
        {/* ================= STICKY SCROLL-SPY NAVBAR ================= */}
        <header className="sticky top-0 z-40 bg-[#090909]/90 backdrop-blur-md border-b border-white/[0.08] px-6 md:px-12 xl:px-16 py-4 flex items-center justify-between">
          {!selectedProject && (
            <div
              ref={progressBarRef}
              className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-[#EF232C] origin-left"
            />
          )}

          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="text-left focus:outline-none group"
          >
            <div className="text-[11px] tracking-[0.2em] uppercase text-white font-semibold group-hover:text-[#EF232C] transition-colors">
              {PROFILE.name}
            </div>
            <div className="text-[9px] tracking-[0.2em] uppercase text-neutral-500 mt-0.5">
              {PROFILE.topLeftSub}
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const active = selectedProject ? item.id === 'projects' : activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 text-[11px] tracking-[0.2em] uppercase transition-colors ${
                    active ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="text-[#EF232C] mr-1.5">{item.num}</span>
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#EF232C]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Status + Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-neutral-300 hover:text-white transition-colors"
            >
              <span>OPEN TO ROLES</span>
              <Sparkles className="h-3 w-3 text-[#EF232C] fill-[#EF232C]" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden flex h-9 w-9 items-center justify-center border border-white/15 text-neutral-300 hover:border-[#EF232C] hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden sticky top-[69px] z-40 border-b border-white/[0.08] bg-[#0D0D0D] overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-3">
                {NAV_ITEMS.map((item) => {
                  const active = selectedProject ? item.id === 'projects' : activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between py-2 text-left text-xs tracking-[0.2em] uppercase border-b border-white/[0.05] last:border-b-0 ${
                        active ? 'text-[#EF232C] font-semibold' : 'text-neutral-300'
                      }`}
                    >
                      <span>
                        <span className="text-[#EF232C] mr-2">{item.num}</span>
                        {item.label}
                      </span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-[#EF232C]" />}
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* ================= MAIN CONTENT OR DEDICATED PROJECT PAGE ================= */}
        <main className="flex-1">
          {selectedProject ? (
            <ProjectDetailPage
              project={selectedProject}
              onBack={closeProjectPage}
              onSelectProject={openProjectPage}
            />
          ) : (
            <>
              <HomePage onNavigate={scrollToSection} />
              <ProjectsPage onSelectProject={openProjectPage} />
              <ExperiencePage />
              <ContactPage />
            </>
          )}
        </main>

        {/* ================= COMPACT PERSISTENT FOOTER BAR ================= */}
        <footer className="border-t border-white/[0.08] px-6 md:px-12 xl:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] tracking-[0.18em] uppercase text-neutral-500">
          <div>
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </div>
          <div className="flex items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`hover:text-white transition-colors ${
                  (selectedProject ? item.id === 'projects' : activeSection === item.id)
                    ? 'text-[#EF232C]'
                    : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </footer>
      </div>

      {/* Compact Non-Overlapping Bot Guide Dock */}
      <BotGuideDock activeSection={activeSection} onNavigate={scrollToSection} />
    </div>
  );
}

export default App;
