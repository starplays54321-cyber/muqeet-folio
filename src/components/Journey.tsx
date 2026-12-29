import { motion } from 'framer-motion';
import { Calendar, Edit3 } from 'lucide-react';
import { JOURNEY_ITEMS } from '../data/portfolioData';

export function Journey() {
  return (
    <section
      id="journey"
      className="relative border-t border-white/[0.06] bg-graphite/35 py-24 sm:py-32"
    >
      <div className="section-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">My Journey</span>
          <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
            My Journey So Far.
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-charcoal/70 px-4 py-1.5 text-xs text-muted">
            <Edit3 className="h-3.5 w-3.5 text-lime-electric" />
            Editable timeline placeholders — add your verified dates and details anytime
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Center / Left Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-lime-electric/50 via-white/15 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10">
            {JOURNEY_ITEMS.map((item, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`relative flex flex-col pl-14 md:w-1/2 md:pl-0 ${
                    isRight ? 'md:ml-auto md:pl-12' : 'md:pr-12'
                  }`}
                >
                  {/* Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[13px] top-6 h-3.5 w-3.5 rounded-full border-2 border-lime-electric bg-charcoal shadow-[0_0_12px_rgba(198,255,77,0.6)] md:left-auto ${
                      isRight ? 'md:-left-[7px]' : 'md:-right-[7px]'
                    }`}
                  />

                  <div className="rounded-3xl border border-white/[0.08] bg-graphite p-6 transition-all duration-300 hover:border-lime-electric/35">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-lime-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lime-electric">
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-offwhite sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
