import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Server, Users, Terminal, Sparkles, GraduationCap, Award } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS, SKILLS, EXPERIENCES, PROFILE } from '../data/resume';

gsap.registerPlugin(ScrollTrigger);

function ExperienceIcon({ type }: { type: 'server' | 'users' | 'terminal' }) {
  if (type === 'server') return <Server className="h-4 w-4 text-[#EF232C]" />;
  if (type === 'users') return <Users className="h-4 w-4 text-[#EF232C]" />;
  return <Terminal className="h-4 w-4 text-[#EF232C]" />;
}

export function ExperiencePage() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      // Scrubbed crimson timeline line drawing down on scroll
      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.gsap-exp-list',
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        '.gsap-exp-item',
        { opacity: 0, x: -36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-exp-list',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gsap-skill-pill',
        { opacity: 0, y: 14, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.4,
          stagger: 0.025,
          ease: 'back.out(1.6)',
          scrollTrigger: {
            trigger: '.gsap-skills-wrap',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="min-h-[calc(100vh-73px)] flex flex-col justify-between border-b border-white/[0.08]"
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="px-6 md:px-12 xl:px-16 py-12 border-b border-white/[0.08]"
      >
        <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
          03 // CAREER, EDUCATION &amp; CAPABILITIES
        </div>
        <h2 className="mt-2 font-display text-5xl md:text-7xl tracking-wide uppercase text-white leading-none">
          EXPERIENCE &amp; STACK
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
          Hands-on full-stack engineering across enterprise ERP platforms (500–700 active users),
          Agile team leadership, real-time WebSocket systems, and Python product engineering.
        </p>
      </div>

      {/* Main 12-Col Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* Experience Timeline */}
        <div className="lg:col-span-7 p-6 md:p-12 xl:p-16 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
          <h3 className="font-display text-2xl md:text-3xl tracking-wider uppercase text-white">
            WORK EXPERIENCE
          </h3>

          <div className="gsap-exp-list relative mt-8 space-y-8 pl-4">
            {/* Scrubbed vertical crimson line */}
            <div
              ref={timelineLineRef}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#EF232C] via-[#D91E26] to-transparent origin-top"
            />

            {EXPERIENCES.map((exp) => (
              <div
                key={exp.index}
                className="gsap-exp-item flex items-start gap-4 border-b border-white/[0.06] pb-7 last:border-b-0 last:pb-0"
              >
                <span className="font-display text-2xl text-[#EF232C] pt-1 shrink-0">
                  {exp.index}
                </span>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.02]">
                  <ExperienceIcon type={exp.icon} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold tracking-[0.14em] uppercase text-white">
                      {exp.role}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#EF232C]">{exp.period}</span>
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">{exp.company}</div>
                  <p className="mt-2.5 text-xs leading-relaxed text-neutral-300">{exp.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Education, Certs, Skills & Quote */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="p-6 md:p-12 space-y-8">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>EDUCATION</span>
              </div>
              <div className="mt-4 space-y-4">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-semibold text-white">{edu.degree}</div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{edu.school}</div>
                    </div>
                    <span className="text-[11px] font-medium text-[#EF232C] shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-6 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
                <Award className="h-3.5 w-3.5" />
                <span>CERTIFICATIONS</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="flex items-start justify-between gap-3">
                    <div className="text-[11px] text-neutral-300">
                      <span className="font-medium text-white">{cert.title}</span>
                      <span className="text-neutral-500"> · {cert.issuer}</span>
                    </div>
                    <span className="text-[10px] text-neutral-500 shrink-0">{cert.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="pt-6 border-t border-white/[0.06]">
              <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
                TECHNICAL SKILLS
              </div>
              <div className="gsap-skills-wrap mt-3 flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="gsap-skill-pill border border-white/15 bg-white/[0.02] px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] uppercase text-neutral-300 hover:border-[#EF232C]/70 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quote strip at bottom of right col */}
          <div ref={quoteRef} className="quote-card-gradient p-6 md:p-10 border-t border-white/[0.08]">
            <p className="text-base font-medium leading-snug text-white/95">
              &ldquo;{PROFILE.quote}&rdquo;
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-script text-2xl text-white/90">{PROFILE.firstName}</span>
              <Sparkles className="h-3.5 w-3.5 text-[#EF232C] fill-[#EF232C]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
