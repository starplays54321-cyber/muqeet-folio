import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-charcoal py-14">
      <div className="section-container">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          {/* Brand Column */}
          <div className="max-w-sm">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-offwhite"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-lime-electric/40 bg-graphite text-sm">
                AM
              </span>
              {PROFILE.brandName}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {PROFILE.footerTagline}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
              <Mail className="h-3.5 w-3.5 text-lime-electric" />
              <span>{PROFILE.contact.email}</span>
            </div>
          </div>

          {/* Navigation + Socials */}
          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-offwhite">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-lime-electric"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-offwhite">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target={social.isPlaceholder ? undefined : '_blank'}
                      rel={
                        social.isPlaceholder ? undefined : 'noopener noreferrer'
                      }
                      onClick={
                        social.isPlaceholder
                          ? (e) => e.preventDefault()
                          : undefined
                      }
                      className="text-sm text-muted transition-colors hover:text-lime-electric"
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <p className="text-xs text-muted">{PROFILE.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-graphite px-4 py-2 text-xs font-medium text-offwhite transition-all hover:border-lime-electric hover:text-lime-electric"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
