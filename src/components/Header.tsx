import { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { NAV_ITEMS, ORG_INFO, type FundId, type PageId } from '../data/missionData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
}

export function Header({ activePage, onNavigate, onOpenDonate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      {/* Subtle top info bar (desktop) */}
      <div className="hidden lg:block border-b border-light-outline-variant bg-light-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between gap-4">
          <p className="font-body text-label-sm text-light-on-surface-variant">
            {ORG_INFO.tagline}
          </p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
              <span
                className="material-symbols-outlined text-body-md text-light-primary"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{ORG_INFO.location}</span>
            </span>
            <a
              href={`mailto:${ORG_INFO.email}`}
              className="inline-flex items-center gap-1.5 font-body text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <span
                className="material-symbols-outlined text-body-md text-light-primary"
                aria-hidden="true"
              >
                mail
              </span>
              <span>{ORG_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 shrink-0 group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-[8px]"
        >
          <BrandLogo variant="light" className="w-10 h-10 shrink-0" />
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-primary leading-tight whitespace-nowrap">
              {ORG_INFO.name}
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
              {ORG_INFO.subtitle}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-6"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'font-label text-label-lg text-light-secondary border-b-2 border-light-secondary pb-1 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-secondary'
                    : 'font-body text-body-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change pb-1 border-b-2 border-transparent whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDonate('general')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 active:opacity-85 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
          >
            <span
              className="material-symbols-outlined material-symbols-filled text-title-md"
              aria-hidden="true"
            >
              favorite
            </span>
            <span>Donate</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Toggle navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-light-outline-variant bg-light-surface text-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 shadow-sm"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'text-left font-label text-label-lg text-light-secondary py-2.5 px-3 rounded-[8px] bg-light-surface-container-low cursor-pointer'
                      : 'text-left font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low py-2.5 px-3 rounded-[8px] transition-colors cursor-pointer'
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-light-outline-variant flex flex-col gap-2 px-3 text-label-sm text-light-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                location_on
              </span>
              {ORG_INFO.location}
            </span>
            <a
              href={`mailto:${ORG_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-light-primary break-all"
            >
              <span className="material-symbols-outlined text-body-md text-light-primary" aria-hidden="true">
                mail
              </span>
              {ORG_INFO.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
