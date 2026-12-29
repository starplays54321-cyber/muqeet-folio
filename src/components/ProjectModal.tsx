import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-graphite shadow-2xl"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-graphite/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-lime-electric/35 bg-lime-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime-electric">
                  {project.category}
                </span>
                {project.isDemo && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                    <FlaskConical className="h-3 w-3" />
                    Demonstration Project
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-charcoal text-offwhite transition-colors hover:border-lime-electric hover:text-lime-electric"
                aria-label="Close project case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {project.thumbnailLabel}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-bold text-offwhite sm:text-4xl"
              >
                {project.title}
              </h3>

              {/* Overview */}
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-charcoal/80 p-5">
                <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lime-electric">
                  Project Overview
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {project.overview}
                </p>
              </div>

              {/* Role */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-charcoal/60 p-4">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-lime-electric" />
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-offwhite">
                    My Role
                  </h4>
                  <p className="mt-1 text-sm text-muted">{project.role}</p>
                </div>
              </div>

              {/* Strategy */}
              <div className="mt-6">
                <h4 className="font-display text-lg font-semibold text-offwhite">
                  Strategy &amp; Approach
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.strategy.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Results Placeholder */}
              <div className="mt-6 rounded-2xl border border-dashed border-white/20 bg-charcoal/50 p-5">
                <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-offwhite">
                  Results (Editable Placeholder)
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.results}
                </p>
              </div>

              {/* Tools Used */}
              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  <Wrench className="h-3.5 w-3.5 text-lime-electric" />
                  <span>Tools &amp; Channels</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-charcoal px-3.5 py-1.5 text-xs font-medium text-offwhite"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Nav */}
              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-charcoal px-4 py-2 text-xs font-semibold text-offwhite transition-colors hover:border-lime-electric hover:text-lime-electric sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-lime-electric px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-lime-dim sm:text-sm"
                >
                  Next Project
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
