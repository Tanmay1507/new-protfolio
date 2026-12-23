import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../data/resume';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl bg-[#101010] border border-white/15 p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-400 hover:border-[#EF232C] hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#EF232C] font-semibold">
              <span>{project.index}</span>
              <span className="h-px w-6 bg-[#EF232C]/60" />
              <span>{project.subtitle}</span>
            </div>

            <h3 className="mt-3 font-display text-4xl md:text-5xl tracking-wide text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-neutral-300 leading-relaxed">{project.tagline}</p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
                Engineering Highlights
              </div>
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <CheckCircle2 className="h-4 w-4 text-[#EF232C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/15 bg-white/[0.03] px-2.5 py-1 text-[11px] uppercase tracking-wider text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#D91E26] hover:bg-[#EF232C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors"
              >
                View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                onClick={onClose}
                className="text-xs uppercase tracking-[0.15em] text-neutral-400 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
