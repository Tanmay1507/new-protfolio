import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Globe, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { HeroScene3D } from '../components/HeroScene3D';

gsap.registerPlugin(ScrollTrigger);

export type PageId = 'home' | 'projects' | 'experience' | 'contact';

export function HomePage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const displayWordRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const center3DRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        displayWordRef.current,
        { opacity: 0, scale: 0.94, y: 24 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9 }
      )
        .fromTo(
          leftColRef.current,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.55'
        )
        .fromTo(
          center3DRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.85 },
          '-=0.65'
        )
        .fromTo(
          rightColRef.current,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.75 },
          '-=0.65'
        );

      // GSAP Showcase-style scroll scrub parallax
      gsap.to(displayWordRef.current, {
        y: 110,
        scale: 1.12,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(leftColRef.current, {
        y: -55,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(center3DRef.current, {
        y: 45,
        scale: 0.86,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to(rightColRef.current, {
        y: -70,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[calc(100vh-73px)] flex flex-col justify-between px-6 md:px-12 xl:px-16 pt-4 pb-8 overflow-hidden border-b border-white/[0.08]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 h-[520px] hero-studio-glow"
      />

      {/* Giant Background Display Word */}
      <div
        ref={displayWordRef}
        aria-hidden="true"
        className="select-none pointer-events-none text-center font-display leading-[0.82] tracking-[-0.01em] portfolio-display-text text-[21vw] md:text-[18.5vw] -mt-2"
      >
        PORTFOLIO
      </div>

      {/* 3-Column Overlap Grid */}
      <div className="relative z-10 -mt-10 sm:-mt-16 md:-mt-28 lg:-mt-36 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
        {/* Left Intro Block */}
        <div ref={leftColRef} className="lg:col-span-4 pb-2 order-2 lg:order-1">
          <div className="font-script text-3xl md:text-4xl text-white/95 -mb-2">
            Hello, I&apos;m
          </div>
          <h1 className="font-display text-6xl sm:text-7xl leading-[0.88] tracking-wide text-white uppercase">
            TANMAY
            <br />
            WAGH
          </h1>
          <div className="mt-3 text-xs font-bold tracking-[0.18em] uppercase text-[#EF232C]">
            {PROFILE.role}
          </div>
          <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-neutral-400 max-w-sm">
            {PROFILE.bio}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 bg-[#D91E26] hover:bg-[#EF232C] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-neutral-400">
              <Globe className="h-3.5 w-3.5 text-[#EF232C]" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </div>

        {/* Centerpiece Interactive 3D Sculpture */}
        <div
          ref={center3DRef}
          className="lg:col-span-5 h-[340px] sm:h-[400px] lg:h-[470px] xl:h-[520px] order-1 lg:order-2 relative"
        >
          <HeroScene3D />
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.22em] uppercase text-neutral-500 whitespace-nowrap">
            Drag to rotate 3D core
          </div>
        </div>

        {/* Right Tagline + Stats */}
        <div
          ref={rightColRef}
          className="lg:col-span-3 flex flex-col justify-between gap-8 pb-2 order-3"
        >
          <div className="flex items-start gap-2.5 lg:justify-end">
            <Sparkles className="h-3.5 w-3.5 text-[#EF232C] fill-[#EF232C] shrink-0 mt-1" />
            <p className="text-xs leading-relaxed text-neutral-300 max-w-[190px]">
              {PROFILE.rightTagline}
            </p>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-5 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0">
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-1 lg:gap-4 border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
              >
                <span className="font-display text-3xl md:text-4xl text-[#EF232C] leading-none">
                  {stat.value}
                </span>
                <span className="whitespace-pre-line text-[9px] leading-tight tracking-[0.18em] uppercase text-neutral-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <div className="relative z-10 mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => onNavigate('projects')}
          className="inline-flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-neutral-500 hover:text-white transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#EF232C] animate-bounce" />
        </button>
      </div>
    </section>
  );
}
