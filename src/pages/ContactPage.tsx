import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Phone, MapPin, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/resume';
import { FooterLaptop3D } from '../components/FooterLaptop3D';

gsap.registerPlugin(ScrollTrigger);

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const laptopBoxRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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

      gsap.fromTo(
        '.gsap-contact-item',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-contact-list',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        laptopBoxRef.current,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: laptopBoxRef.current,
            start: 'top 82%',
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
      id="contact"
      className="min-h-[calc(100vh-130px)] flex flex-col justify-center px-6 md:px-12 xl:px-16 py-16"
    >
      <div ref={headerRef} className="border-b border-white/[0.08] pb-8">
        <div className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#EF232C]">
          04 // GET IN TOUCH
        </div>
        <h2 className="mt-2 font-display text-5xl md:text-7xl tracking-wide uppercase text-white leading-[0.92]">
          LET&apos;S WORK TOGETHER
          <Sparkles className="inline-block ml-3 h-5 w-5 text-[#EF232C] fill-[#EF232C] align-top" />
        </h2>
        <p className="mt-3 text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
          Currently open to full-stack software engineering roles, internships, and AI-tooling
          collaborations. Reach out directly or explore my repositories.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Contact Details */}
        <div className="gsap-contact-list lg:col-span-6 space-y-4">
          <div className="gsap-contact-item flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-white/[0.02] p-4">
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="flex items-center gap-3 text-xs sm:text-sm text-white hover:text-[#EF232C] transition-colors"
            >
              <Mail className="h-4 w-4 text-[#EF232C]" />
              <span>{PROFILE.contact.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-neutral-300 hover:border-[#EF232C] hover:text-white transition-colors"
            >
              {copied ? <Check className="h-3 w-3 text-[#EF232C]" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            className="gsap-contact-item group flex items-center justify-between border border-white/10 bg-white/[0.02] p-4 hover:border-[#EF232C]/60 transition-colors"
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
              <Github className="h-4 w-4 text-[#EF232C]" />
              <span>{PROFILE.contact.githubLabel}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </a>

          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="gsap-contact-item group flex items-center justify-between border border-white/10 bg-white/[0.02] p-4 hover:border-[#EF232C]/60 transition-colors"
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-200">
              <Linkedin className="h-4 w-4 text-[#EF232C]" />
              <span className="truncate">{PROFILE.contact.linkedinLabel}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </a>

          <div className="gsap-contact-item grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 border border-white/10 bg-white/[0.02] p-4 text-xs text-neutral-300">
              <Phone className="h-4 w-4 text-[#EF232C] shrink-0" />
              <span>{PROFILE.contact.phone}</span>
            </div>
            <div className="flex items-center gap-3 border border-white/10 bg-white/[0.02] p-4 text-xs text-neutral-300">
              <MapPin className="h-4 w-4 text-[#EF232C] shrink-0" />
              <span>{PROFILE.contact.location}</span>
            </div>
          </div>
        </div>

        {/* Interactive 3D Laptop */}
        <div
          ref={laptopBoxRef}
          className="lg:col-span-6 h-[340px] sm:h-[400px] border border-white/[0.08] bg-white/[0.01] relative"
        >
          <FooterLaptop3D />
          <div className="pointer-events-none absolute bottom-3 left-4 text-[10px] tracking-[0.2em] uppercase text-neutral-500">
            Interactive 3D Workspace
          </div>
        </div>
      </div>
    </section>
  );
}
