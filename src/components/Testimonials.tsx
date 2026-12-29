import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[index];

  return (
    <section className="relative py-24 sm:py-32">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Testimonials</span>
          <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
            What People Say.
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
            Editable Placeholder Section — Genuine Testimonials Coming Soon
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-graphite p-8 sm:p-12">
            <Quote
              aria-hidden="true"
              className="h-10 w-10 text-lime-electric/35 sm:h-12 sm:w-12"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 min-h-[170px]"
              >
                <blockquote className="font-display text-xl font-medium leading-relaxed text-offwhite/95 sm:text-2xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                  <div>
                    <p className="font-display text-base font-semibold text-offwhite">
                      {current.author}
                    </p>
                    <p className="text-sm text-muted">
                      {current.role} · {current.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-dashed border-amber-400/35 bg-amber-400/10 px-3 py-1 text-[11px] font-medium text-amber-300">
                    Placeholder Card
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? 'w-8 bg-lime-electric'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-graphite text-offwhite transition-all hover:border-lime-electric hover:text-lime-electric"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-graphite text-offwhite transition-all hover:border-lime-electric hover:text-lime-electric"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
