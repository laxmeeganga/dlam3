import { BrandLogo } from './BrandLogo';
import { ORG_INFO, PROGRAMS, type PageId, type ProgramItem } from '../data/missionData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectProgram: (program: ProgramItem) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onNavigate, onSelectProgram, onOpenLegal }: FooterProps) {
  return (
    <footer
      id="footer"
      className="bg-navy-deep text-light-on-primary border-t border-light-on-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
        {/* Brand Column */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright rounded-[8px] self-start"
          >
            <BrandLogo variant="dark" className="w-9 h-9 shrink-0" />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-on-primary">
                {ORG_INFO.name}
              </span>
              <span className="font-body text-label-sm text-light-primary-container">
                {ORG_INFO.subtitle}
              </span>
            </div>
          </button>
          <p className="font-body text-body-md text-light-primary-container max-w-sm">
            Partnering with Divine Love Charitable Trust (DLCT) in India to advance education, clean
            water, women&apos;s livelihoods, and elder care.
          </p>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className="font-title text-title-md text-light-on-primary">Quick Links</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-primary-container">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('programs')}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                Our Work
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('building-futures')}
                className="hover:text-gold-bright transition-colors cursor-pointer"
              >
                Building Futures!
              </button>
            </li>
          </ul>
        </div>

        {/* Our Work */}
        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-title text-title-md text-light-on-primary">Our Work</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-primary-container">
            {PROGRAMS.map((program) => (
              <li key={program.id}>
                <button
                  type="button"
                  onClick={() => onSelectProgram(program)}
                  className="hover:text-gold-bright transition-colors text-left cursor-pointer"
                >
                  {program.footerLabel}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className="font-title text-title-md text-light-on-primary">Contact Us</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-primary-container">
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-title-md text-gold-bright"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{ORG_INFO.location}</span>
            </li>
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-title-md text-gold-bright"
                aria-hidden="true"
              >
                mail
              </span>
              <a
                href={`mailto:${ORG_INFO.email}`}
                className="hover:text-gold-bright transition-colors break-all"
              >
                {ORG_INFO.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-title-md text-gold-bright"
                aria-hidden="true"
              >
                call
              </span>
              <span className="font-mono text-mono-md tabular-nums">{ORG_INFO.phone}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Legal Bottom Bar */}
      <div className="border-t border-light-on-primary/15 bg-navy-deep">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-body text-label-sm text-light-primary-container">
          <p>© {ORG_INFO.copyrightYear} {ORG_INFO.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono tabular-nums">EIN {ORG_INFO.ein}</span>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-gold-bright transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-gold-bright transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
