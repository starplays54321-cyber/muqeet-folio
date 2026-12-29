import { motion } from 'framer-motion';
import {
  Compass,
  FileText,
  Layers,
  Mail,
  Search,
  Share2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import type { ServiceItem } from '../types/portfolio';

const iconMap: Record<ServiceItem['icon'], typeof Share2> = {
  share2: Share2,
  search: Search,
  target: Target,
  fileText: FileText,
  trendingUp: TrendingUp,
  compass: Compass,
  mail: Mail,
  layers: Layers,
};

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-white/[0.06] bg-graphite/35 py-24 sm:py-32"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <span className="section-eyebrow">Services</span>
            <h2 className="mt-5 font-display text-3xl font-bold text-offwhite sm:text-4xl lg:text-5xl">
              What I Can Do For Your Brand.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-sm text-sm leading-relaxed text-muted sm:text-base"
          >
            Core digital marketing service offerings structured to support
            visibility, audience connection, and strategic growth.
          </motion.p>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.08] bg-graphite p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-lime-electric/45 hover:bg-graphite-light hover:shadow-lime-glow"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-charcoal text-lime-electric transition-all duration-300 group-hover:border-lime-electric group-hover:bg-lime-electric group-hover:text-charcoal">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-semibold tracking-widest text-muted/70 transition-colors group-hover:text-lime-electric">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-offwhite">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-offwhite">
                    {service.tag}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white/15 transition-colors group-hover:bg-lime-electric" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
