import { Sparkles } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export function MarqueeBanner() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/[0.08] bg-graphite/80 py-4"
    >
      <div className="flex w-max animate-marquee items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-sm font-semibold tracking-[0.2em] text-offwhite/85 sm:text-base">
              {item}
            </span>
            <Sparkles className="h-4 w-4 text-lime-electric" />
          </div>
        ))}
      </div>
    </div>
  );
}
