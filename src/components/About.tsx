import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Download, Lightbulb } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-graphite p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-charcoal">
                <img
                  src={PROFILE.portraitPath}
                  alt={`${PROFILE.ownerName} - About portrait`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 py-1 text-xs text-muted">
                <span className="font-display font-medium text-offwhite">
                  {PROFILE.ownerName}
                </span>
                <span className="uppercase tracking-[0.16em] text-lime-electric">
                  Digital Strategist
                </span>
              </div>
            </div>

            {/* Subtle Corner Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-3xl border border-lime-electric/25 bg-lime-electric/[0.04]"
            />
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="section-eyebrow">About Me</span>

            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-offwhite sm:text-4xl lg:text-5xl">
              {PROFILE.aboutHeading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Philosophy & Goals Cards */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {PROFILE.aboutHighlights.map((item, idx) => {
                const Icon = idx === 0 ? Lightbulb : Compass;
                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-white/[0.08] bg-graphite p-5 transition-all duration-300 hover:border-lime-electric/35"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lime-electric/10 text-lime-electric transition-colors group-hover:bg-lime-electric group-hover:text-charcoal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-offwhite">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              {PROFILE.cvUrl ? (
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="inline-flex items-center gap-2 rounded-full bg-lime-electric px-6 py-3 text-sm font-semibold text-charcoal transition-all hover:bg-lime-dim hover:shadow-lime-glow"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              ) : (
                <span
                  title="Add your CV PDF path in src/data/portfolioData.ts to enable download"
                  className="inline-flex cursor-default items-center gap-2 rounded-full border border-dashed border-white/20 bg-graphite/60 px-6 py-3 text-sm font-medium text-muted"
                >
                  <Download className="h-4 w-4" />
                  CV Download (Ready to Attach)
                </span>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-offwhite transition-colors hover:text-lime-electric"
              >
                Start a conversation
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
