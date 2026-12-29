import { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Layers, Wrench } from 'lucide-react';
import { MARKETING_SKILLS, MARKETING_TOOLS } from '../data/portfolioData';
import { ToolLogo } from './ToolLogos';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = [
    'All',
    ...Array.from(new Set(MARKETING_SKILLS.map((s) => s.category))),
  ];

  const filteredSkills =
    activeCategory === 'All'
      ? MARKETING_SKILLS
      : MARKETING_SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="section-eyebrow">Skills &amp; Expertise</span>
            <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
              Tools, Skills &amp; Marketing Expertise.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex max-w-md items-start gap-3 rounded-2xl border border-dashed border-lime-electric/30 bg-lime-electric/[0.05] px-4 py-3 text-xs leading-relaxed text-muted"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric" />
            <span>
              Editable skills &amp; tool placeholders — customize this list in{' '}
              <code className="rounded bg-charcoal px-1.5 py-0.5 text-[11px] text-offwhite">
                portfolioData.ts
              </code>{' '}
              to reflect your confirmed proficiency.
            </span>
          </motion.div>
        </div>

        {/* Dashboard Layout */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Marketing Skills Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-white/[0.08] bg-graphite p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric">
                  <Layers className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-offwhite">
                    Marketing Skills
                  </h3>
                  <p className="text-xs text-muted">
                    {MARKETING_SKILLS.length} editable skill areas
                  </p>
                </div>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                      isActive
                        ? 'border-lime-electric bg-lime-electric text-charcoal'
                        : 'border-white/10 bg-charcoal text-muted hover:border-white/25 hover:text-offwhite'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Skills List */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {filteredSkills.map((skill) => (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-charcoal px-3.5 py-2.5 text-sm font-medium text-offwhite transition-all hover:border-lime-electric/45"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-electric/70 transition-transform group-hover:scale-125" />
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Marketing Tools Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-white/[0.08] bg-graphite p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric">
                  <Wrench className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-offwhite">
                    Marketing Tools
                  </h3>
                  <p className="text-xs text-muted">
                    Editable tool stack with recognizable marks
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-white/10 bg-charcoal px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-muted sm:inline-flex">
                Placeholder Set
              </span>
            </div>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {MARKETING_TOOLS.map((tool) => (
                <div
                  key={tool.id}
                  className="group flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-charcoal/90 p-4 transition-all duration-300 hover:border-lime-electric/40 hover:bg-charcoal"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-graphite transition-transform duration-300 group-hover:scale-105">
                    <ToolLogo id={tool.id} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="truncate font-display text-sm font-semibold text-offwhite">
                        {tool.name}
                      </h4>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-lime-electric/80">
                      {tool.category}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {tool.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
