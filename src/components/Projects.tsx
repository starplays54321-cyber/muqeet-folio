import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

const themeStyles: Record<
  ProjectItem['visualTheme'],
  { gradient: string; accent: string; bars: string[] }
> = {
  lime: {
    gradient: 'from-lime-electric/20 via-charcoal to-charcoal',
    accent: '#C6FF4D',
    bars: ['35%', '60%', '48%', '82%', '68%', '92%'],
  },
  emerald: {
    gradient: 'from-emerald-400/20 via-charcoal to-charcoal',
    accent: '#34D399',
    bars: ['28%', '42%', '56%', '65%', '79%', '88%'],
  },
  cyan: {
    gradient: 'from-cyan-400/20 via-charcoal to-charcoal',
    accent: '#22D3EE',
    bars: ['45%', '52%', '74%', '60%', '86%', '72%'],
  },
  amber: {
    gradient: 'from-amber-400/20 via-charcoal to-charcoal',
    accent: '#FBBF24',
    bars: ['50%', '38%', '64%', '78%', '56%', '84%'],
  },
  violet: {
    gradient: 'from-violet-400/20 via-charcoal to-charcoal',
    accent: '#A78BFA',
    bars: ['30%', '55%', '44%', '66%', '76%', '90%'],
  },
  slate: {
    gradient: 'from-slate-300/15 via-charcoal to-charcoal',
    accent: '#E2E8F0',
    bars: ['40%', '58%', '50%', '72%', '65%', '82%'],
  },
};

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const categories = [
    'All',
    ...Array.from(new Set(PROJECTS.map((p) => p.category))),
  ];

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const activeProject =
    selectedIndex !== null ? filtered[selectedIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % filtered.length);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.06] bg-graphite/35 py-24 sm:py-32"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="section-eyebrow">Portfolio</span>
            <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
              Selected Work &amp; Creative Experiments.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              All items below are clearly labeled{' '}
              <span className="text-offwhite">demonstration project</span>{' '}
              templates. Replace them with verified client work and real metrics
              as your portfolio grows.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedIndex(null);
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'border-lime-electric bg-lime-electric text-charcoal'
                      : 'border-white/10 bg-graphite text-muted hover:border-white/25 hover:text-offwhite'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => {
            const theme = themeStyles[project.visualTheme];
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={() => setSelectedIndex(index)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-graphite transition-all duration-300 hover:-translate-y-1.5 hover:border-lime-electric/45 hover:shadow-lime-glow"
              >
                {/* Bespoke Editorial Graphic Thumbnail (no fake client stock imagery) */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-gradient-to-br ${theme.gradient} p-5`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-charcoal/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-offwhite">
                      {project.category}
                    </span>
                    {project.isDemo && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-charcoal/80 px-2.5 py-1 text-[10px] font-medium text-amber-300">
                        <FlaskConical className="h-3 w-3" />
                        Demo Concept
                      </span>
                    )}
                  </div>

                  {/* Abstract Strategy Concept Illustration (decorative bars, no fake numeric claims) */}
                  <div
                    aria-hidden="true"
                    className="mt-6 flex h-24 items-end gap-2.5 rounded-2xl border border-white/[0.06] bg-charcoal/65 px-4 pb-3 pt-4"
                  >
                    {theme.bars.map((height, bIdx) => (
                      <div
                        key={bIdx}
                        style={{
                          height,
                          backgroundColor:
                            bIdx === theme.bars.length - 1
                              ? theme.accent
                              : 'rgba(245,245,242,0.12)',
                        }}
                        className="flex-1 rounded-t-md transition-all duration-500 group-hover:opacity-95"
                      />
                    ))}
                  </div>

                  <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-muted">
                    {project.thumbnailLabel}
                  </p>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-offwhite transition-colors group-hover:text-lime-electric">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-charcoal px-2 py-1 text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIndex(index);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-electric transition-transform group-hover:translate-x-0.5"
                    >
                      View Project
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
