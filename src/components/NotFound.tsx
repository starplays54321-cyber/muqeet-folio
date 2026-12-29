import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function NotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-charcoal px-6 text-center">
      <span className="section-eyebrow">Error 404</span>
      <h1 className="mt-6 font-display text-7xl font-bold tracking-tight text-lime-electric sm:text-9xl">
        404
      </h1>
      <h2 className="mt-4 font-display text-2xl font-semibold text-offwhite sm:text-3xl">
        Looks like this page went off the funnel.
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist on{' '}
        {PROFILE.brandName}. Let&apos;s get you back to the main portfolio.
      </p>
      <button
        type="button"
        onClick={onGoHome}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-lime-electric px-7 py-3.5 text-sm font-semibold text-charcoal transition-all hover:bg-lime-dim hover:shadow-lime-glow"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </button>
    </main>
  );
}
