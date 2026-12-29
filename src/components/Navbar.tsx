import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
      let current = '#home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-white/[0.08] py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-offwhite transition-colors"
          aria-label="Abdul Muqeed's Folio - Go to home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-lime-electric/40 bg-graphite font-display text-sm font-bold text-offwhite transition-all duration-300 group-hover:border-lime-electric group-hover:shadow-lime-glow">
            AM
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-lime-electric ring-2 ring-charcoal" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
            {PROFILE.brandName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-graphite/70 p-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-charcoal'
                    : 'text-muted hover:text-offwhite'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-lime-electric"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-2 rounded-full bg-lime-electric px-5 py-2.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:bg-lime-dim hover:shadow-lime-glow sm:inline-flex"
          >
            Let&apos;s Work Together
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-graphite text-offwhite transition-colors hover:border-lime-electric/50 hover:text-lime-electric lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-white/[0.08] bg-charcoal/95 px-6 py-8 backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-xl font-medium transition-colors ${
                      isActive
                        ? 'border-lime-electric/40 bg-lime-electric/10 text-lime-electric'
                        : 'border-white/[0.06] bg-graphite/60 text-offwhite hover:border-white/20'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 opacity-70" />
                  </motion.a>
                );
              })}

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28 }}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-2xl bg-lime-electric px-6 py-4 text-base font-semibold text-charcoal transition-all hover:bg-lime-dim"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="h-5 w-5" />
              </motion.a>
            </nav>

            <div className="mt-10 rounded-2xl border border-white/[0.08] bg-graphite/50 p-5 text-sm text-muted">
              <p className="font-display font-medium text-offwhite">
                {PROFILE.ownerName}
              </p>
              <p className="mt-1">{PROFILE.roles}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
