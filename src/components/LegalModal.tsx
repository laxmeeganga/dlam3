import { useEffect } from 'react';
import { SafeImage } from './SafeImage';
import { ORG_INFO, type FundId, type StoryUpdate } from '../data/missionData';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-lg bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="px-6 py-4 bg-light-primary text-light-on-primary flex items-center justify-between gap-4">
          <h2 id="legal-modal-title" className="font-headline text-headline-md">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="w-9 h-9 rounded-[8px] inline-flex items-center justify-center hover:bg-navy-deep transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4 font-body text-body-md text-light-on-surface-variant">
          <p className="font-mono text-label-sm text-light-primary">
            {ORG_INFO.name} · EIN {ORG_INFO.ein} · Effective {ORG_INFO.copyrightYear}
          </p>
          {isPrivacy ? (
            <>
              <p>
                {ORG_INFO.name} ({ORG_INFO.shortName}) respects the privacy of every visitor,
                donor, partner church, and community supporter. We never sell, rent, or trade donor
                contact information with third parties.
              </p>
              <h3 className="font-title text-title-md text-light-primary pt-1">
                Information You Provide
              </h3>
              <p>
                When you record a giving pledge, submit a contact inquiry, or request newsletter
                updates on this web app, your details are used solely to respond to your inquiry,
                issue charitable acknowledgment receipts when gifts are received, and share mission
                updates you opt into.
              </p>
              <h3 className="font-title text-title-md text-light-primary pt-1">
                Local Browser Storage
              </h3>
              <p>
                Pledge reference records created inside this interactive preview are stored locally
                in your browser for your convenience. No payment card numbers are collected or
                transmitted here.
              </p>
              <h3 className="font-title text-title-md text-light-primary pt-1">Contact</h3>
              <p>
                Questions about donor privacy may be directed to{' '}
                <a href={`mailto:${ORG_INFO.email}`} className="text-light-secondary underline">
                  {ORG_INFO.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the website of {ORG_INFO.name} ({ORG_INFO.shortName}), a Florida-based
                501(c)(3) charitable organization (EIN {ORG_INFO.ein}). By browsing this site, you
                agree to use its informational materials respectfully and lawfully.
              </p>
              <h3 className="font-title text-title-md text-light-primary pt-1">
                Charitable Status &amp; Program Descriptions
              </h3>
              <p>
                Program milestones and campaign descriptions reflect ongoing work carried out by
                DLAM in partnership with {ORG_INFO.partnerName} ({ORG_INFO.partnerShortName}) in
                India. Where donations are designated to a specific initiative, DLAM makes every
                good-faith effort to honor donor intent in accordance with IRS 501(c)(3) governance
                standards.
              </p>
              <h3 className="font-title text-title-md text-light-primary pt-1">
                Intellectual Property
              </h3>
              <p>
                Original mission text, graphics, and brand marks remain the property of{' '}
                {ORG_INFO.name}. All rights reserved.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-3.5 bg-light-surface-container-low border-t border-light-outline-variant flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-deep transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface StoryModalProps {
  story: StoryUpdate | null;
  onClose: () => void;
  onSupportFund: (fund: FundId) => void;
}

export function StoryModal({ story, onClose, onSupportFund }: StoryModalProps) {
  useEffect(() => {
    if (!story) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [story, onClose]);

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article className="w-full max-w-2xl rounded-lg bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="relative h-56 shrink-0 bg-navy-deep">
          <SafeImage
            src={story.image}
            alt={story.imageAlt}
            className="w-full h-full object-cover"
            fallbackIcon="article"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close update reader"
            className="absolute top-4 right-4 w-10 h-10 rounded-[8px] bg-navy-deep/80 text-light-on-primary hover:bg-navy-deep inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-on-surface-variant font-normal">
            <span className="font-label text-light-secondary">{story.category}</span>
            <span aria-hidden="true">·</span>
            <span>{story.date}</span>
            <span aria-hidden="true">·</span>
            <span>{story.location}</span>
            <span aria-hidden="true">·</span>
            <span>{story.readTime}</span>
          </div>
          <h2 id="story-modal-title" className="font-headline text-headline-lg text-light-primary text-balance">
            {story.title}
          </h2>
          <div className="flex flex-col gap-3">
            {story.body.map((paragraph, i) => (
              <p
                key={i}
                className="font-body text-body-lg text-light-on-surface-variant leading-relaxed text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="px-6 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[8px] border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            Back to Updates
          </button>
          <button
            type="button"
            onClick={() => {
              const fund = story.relatedFund;
              onClose();
              onSupportFund(fund);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Support This Work</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}
