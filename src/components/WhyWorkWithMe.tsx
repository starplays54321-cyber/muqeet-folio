import { motion } from 'framer-motion';
import { BarChart3, Brain, Rocket, Sparkles } from 'lucide-react';
import { VALUE_PROPS } from '../data/portfolioData';
import type { ValuePropItem } from '../types/portfolio';

const iconMap: Record<ValuePropItem['icon'], typeof Brain> = {
  brain: Brain,
  sparkles: Sparkles,
  barChart3: BarChart3,
  rocket: Rocket,
};

export function WhyWorkWithMe() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="section-eyebrow">Value Proposition</span>
          <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
            Why Choose Abdul?
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-graphite p-7 transition-all duration-300 hover:-translate-y-1 hover:border-lime-electric/45"
              >
                <span className="font-display text-5xl font-bold text-white/[0.06] transition-colors group-hover:text-lime-electric/20">
                  {item.number}
                </span>

                <div className="-mt-3 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-electric/10 text-lime-electric transition-all duration-300 group-hover:bg-lime-electric group-hover:text-charcoal">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-offwhite">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
