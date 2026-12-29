import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Ambient Background Layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-lime-electric/[0.09] blur-[120px] animate-pulse-soft"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[420px] w-[420px] rounded-full bg-lime-electric/[0.05] blur-[110px]"
      />

      <div className="section-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            {/* Availability + Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-7 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-electric/30 bg-lime-electric/10 px-4 py-1.5 text-xs font-medium text-lime-electric">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-electric opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-electric" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
                {PROFILE.eyebrow}
              </span>
            </motion.div>

            {/* Main Oversized Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-offwhite sm:text-5xl md:text-6xl xl:text-[4.4rem]"
            >
              {PROFILE.headlineTop}{' '}
              <span className="relative inline-block text-lime-electric">
                {PROFILE.headlineHighlight}
              </span>
            </motion.h1>

            {/* Secondary Tagline Accent */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 inline-flex items-center gap-2 font-display text-sm font-medium uppercase tracking-[0.14em] text-offwhite/80"
            >
              <Sparkles className="h-4 w-4 text-lime-electric" />
              {PROFILE.taglineAlt}
            </motion.p>

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-lime-electric px-7 py-3.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:bg-lime-dim hover:shadow-lime-glow sm:text-base"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-graphite/70 px-7 py-3.5 text-sm font-semibold text-offwhite backdrop-blur-sm transition-all duration-300 hover:border-lime-electric/60 hover:bg-graphite sm:text-base"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4 text-lime-electric transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            {/* Role Pillars */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs font-medium uppercase tracking-[0.16em] text-muted sm:text-sm"
            >
              <span>Digital Marketer</span>
              <span className="h-1 w-1 rounded-full bg-lime-electric" />
              <span>Growth Strategist</span>
              <span className="h-1 w-1 rounded-full bg-lime-electric" />
              <span>Creative Thinker</span>
            </motion.div>
          </div>

          {/* Right Portrait Showcase Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[440px]"
          >
            {/* Subtle Rotating Ring Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] border border-dashed border-lime-electric/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-[2.1rem] bg-gradient-to-br from-lime-electric/25 via-transparent to-white/10 blur-sm"
            />

            {/* Main Portrait Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-graphite p-2.5 shadow-card">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-charcoal">
                <img
                  src={PROFILE.portraitPath}
                  alt={PROFILE.portraitAlt}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  loading="eager"
                />
                {/* Very subtle bottom vignette for crisp badge readability without touching the face */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent"
                />

                {/* Bottom Identity Label inside Frame */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-charcoal/75 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="font-display text-sm font-semibold text-offwhite">
                      {PROFILE.ownerName}
                    </p>
                    <p className="text-xs text-muted">Personal Brand Portfolio</p>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime-electric text-charcoal">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Editorial Tag */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-5 top-8 hidden rounded-2xl border border-white/10 bg-graphite/90 px-4 py-2.5 shadow-card backdrop-blur-md sm:block"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lime-electric">
                Focus
              </p>
              <p className="mt-0.5 font-display text-sm font-medium text-offwhite">
                Strategy + Creativity
              </p>
            </motion.div>

            {/* Floating Editorial Tag 2 */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-4 bottom-24 hidden rounded-2xl border border-lime-electric/25 bg-graphite/90 px-4 py-2.5 shadow-card backdrop-blur-md sm:block"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Mindset
              </p>
              <p className="mt-0.5 font-display text-sm font-medium text-lime-electric">
                Data-Driven Growth
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
