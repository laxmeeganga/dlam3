import { useEffect } from 'react';
import { SafeImage } from './SafeImage';
import { ORG_INFO, type FundId, type ProgramItem } from '../data/missionData';

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onSupportProgram: (fund: FundId, suggestedAmount: number) => void;
}

export function ProgramModal({ program, onClose, onSupportProgram }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-lg bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Hero Image Header */}
        <div className="relative h-56 shrink-0 bg-navy-deep">
          <SafeImage
            src={program.image}
            alt={program.imageAlt}
            className="w-full h-full object-cover"
            fallbackIcon={program.icon}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/40 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close program details"
            className="absolute top-4 right-4 w-10 h-10 rounded-[8px] bg-navy-deep/75 text-light-on-primary hover:bg-navy-deep inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
          <div className="absolute bottom-4 left-6 right-6 flex flex-col gap-1">
            <span className="font-label text-label-sm text-gold-bright">
              {ORG_INFO.shortName} &amp; {ORG_INFO.partnerShortName} · Core Program
            </span>
            <h2
              id="program-modal-title"
              className="font-headline text-headline-lg text-light-on-primary"
            >
              {program.title}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-md bg-impact-tint border border-light-outline-variant">
            <div className="flex items-center gap-3">
              <span
                className={`material-symbols-outlined text-headline-lg ${program.iconColorClass}`}
                aria-hidden="true"
              >
                {program.icon}
              </span>
              <div>
                <p className="font-title text-headline-md text-light-primary tabular-nums leading-tight">
                  {program.milestone}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {program.milestoneLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {program.fullDescription.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-body text-body-md text-light-on-surface-variant leading-relaxed text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant">
            <h3 className="font-title text-title-md text-light-primary">
              Practical Program Focus
            </h3>
            <ul className="flex flex-col gap-2">
              {program.focusAreas.map((area, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface-variant">
            <strong className="text-light-primary font-mono tabular-nums">
              Suggested gift: ${program.suggestedGift}
            </strong>{' '}
            — {program.giftNote}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-light-surface-container-low border-t border-light-outline-variant flex flex-wrap items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[8px] border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              const target = program;
              onClose();
              onSupportProgram(target.id, target.suggestedGift);
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span>Support This Program</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
