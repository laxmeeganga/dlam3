import { useEffect, useState, type FormEvent } from 'react';
import {
  GIVING_FUNDS,
  ORG_INFO,
  type FundId,
  type SavedPledge,
} from '../data/missionData';

interface DonateModalProps {
  isOpen: boolean;
  initialFund: FundId;
  initialAmount?: number;
  onClose: () => void;
  onPledgeSaved: (pledge: SavedPledge) => void;
  recentPledges: SavedPledge[];
}

const PRESET_AMOUNTS = [35, 75, 150, 500, 1000];

function getImpactNote(fundId: FundId, amount: number): string {
  const fund = GIVING_FUNDS.find((f) => f.id === fundId) ?? GIVING_FUNDS[0];
  if (amount >= 1000) return fund.impacts[1000];
  if (amount >= 500) return fund.impacts[500];
  if (amount >= 150) return fund.impacts[150];
  if (amount >= 75) return fund.impacts[75];
  return fund.impacts[35];
}

export function DonateModal({
  isOpen,
  initialFund,
  initialAmount,
  onClose,
  onPledgeSaved,
  recentPledges,
}: DonateModalProps) {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [fundId, setFundId] = useState<FundId>(initialFund);
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(
    initialAmount && PRESET_AMOUNTS.includes(initialAmount) ? initialAmount : 75
  );
  const [customAmount, setCustomAmount] = useState<string>(
    initialAmount && !PRESET_AMOUNTS.includes(initialAmount) ? String(initialAmount) : ''
  );
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [tribute, setTribute] = useState('');
  const [showTribute, setShowTribute] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedPledge, setConfirmedPledge] = useState<SavedPledge | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFundId(initialFund);
      if (initialAmount) {
        if (PRESET_AMOUNTS.includes(initialAmount)) {
          setSelectedPreset(initialAmount);
          setCustomAmount('');
        } else {
          setSelectedPreset('custom');
          setCustomAmount(String(initialAmount));
        }
      }
      setConfirmedPledge(null);
      setError(null);
      setCopiedRef(false);
    }
  }, [isOpen, initialFund, initialAmount]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeAmount =
    selectedPreset === 'custom' ? Number.parseFloat(customAmount) || 0 : selectedPreset;
  const activeFund = GIVING_FUNDS.find((f) => f.id === fundId) ?? GIVING_FUNDS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!Number.isFinite(activeAmount) || activeAmount < 5) {
      setError('Please select or enter a gift amount of at least $5.');
      return;
    }
    if (donorName.trim().length < 2) {
      setError('Please enter your full name for the giving record.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(donorEmail.trim())) {
      setError('Please enter a valid email address for receipt details.');
      return;
    }

    const reference = `DLAM-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const pledge: SavedPledge = {
      reference,
      amount: Math.round(activeAmount * 100) / 100,
      frequency,
      fundId,
      fundLabel: activeFund.label,
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      tribute: showTribute && tribute.trim() ? tribute.trim() : undefined,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onPledgeSaved(pledge);
    setConfirmedPledge(pledge);
  };

  const handleCopyReference = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl rounded-lg bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-light-primary text-light-on-primary px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm text-gold-bright tabular-nums">
              501(c)(3) Nonprofit · EIN {ORG_INFO.ein}
            </span>
            <h2 id="donate-modal-title" className="font-headline text-headline-md md:text-headline-lg text-light-on-primary">
              {confirmedPledge ? 'Thank You for Standing With Us' : 'Make a Gift to DLAM'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close donation dialog"
            className="w-10 h-10 rounded-[8px] inline-flex items-center justify-center text-light-primary-container hover:bg-navy-deep hover:text-light-on-primary transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {confirmedPledge ? (
            <div className="flex flex-col gap-6">
              <div className="p-5 rounded-md bg-impact-tint border border-light-outline-variant flex items-start gap-3.5">
                <span
                  className="material-symbols-outlined text-headline-lg text-success shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-title text-title-md text-light-primary">
                    Giving pledge recorded locally
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Dear {confirmedPledge.donorName}, your{' '}
                    <strong className="text-light-primary">
                      ${confirmedPledge.amount.toLocaleString('en-US', { minimumFractionDigits: confirmedPledge.amount % 1 === 0 ? 0 : 2 })}
                      {confirmedPledge.frequency === 'monthly' ? ' / month' : ' one-time'}
                    </strong>{' '}
                    pledge toward <strong className="text-light-primary">{confirmedPledge.fundLabel}</strong>{' '}
                    has been saved in this browser. To complete an actual tax-deductible payment,
                    please coordinate with DLAM directly at{' '}
                    <a
                      href={`mailto:${ORG_INFO.email}?subject=Donation%20Pledge%20${encodeURIComponent(confirmedPledge.reference)}`}
                      className="text-light-secondary font-medium underline"
                    >
                      {ORG_INFO.email}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-md border border-light-outline-variant bg-light-surface-container-low p-5 text-body-md">
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Reference ID</dt>
                  <dd className="font-mono text-mono-md text-light-primary tabular-nums mt-0.5 flex items-center gap-2">
                    <span>{confirmedPledge.reference}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyReference(confirmedPledge.reference)}
                      className="text-label-sm font-label text-light-secondary hover:underline cursor-pointer"
                    >
                      {copiedRef ? 'Copied' : 'Copy'}
                    </button>
                  </dd>
                </div>
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Date</dt>
                  <dd className="text-light-on-surface mt-0.5 tabular-nums">
                    {confirmedPledge.createdAt}
                  </dd>
                </div>
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Designated Fund</dt>
                  <dd className="text-light-on-surface mt-0.5">{confirmedPledge.fundLabel}</dd>
                </div>
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Gift Schedule</dt>
                  <dd className="text-light-on-surface mt-0.5 capitalize tabular-nums">
                    ${confirmedPledge.amount.toLocaleString('en-US')} ({confirmedPledge.frequency})
                  </dd>
                </div>
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Email on Record</dt>
                  <dd className="text-light-on-surface mt-0.5 break-all">
                    {confirmedPledge.donorEmail}
                  </dd>
                </div>
                <div>
                  <dt className="text-label-sm text-light-on-surface-variant">Tax ID (EIN)</dt>
                  <dd className="font-mono text-mono-md text-light-on-surface mt-0.5 tabular-nums">
                    {ORG_INFO.ein}
                  </dd>
                </div>
                {confirmedPledge.tribute && (
                  <div className="sm:col-span-2 pt-2 border-t border-light-outline-variant">
                    <dt className="text-label-sm text-light-on-surface-variant">
                      Tribute / Dedication
                    </dt>
                    <dd className="text-light-on-surface mt-0.5">{confirmedPledge.tribute}</dd>
                  </div>
                )}
              </dl>

              <p className="text-label-sm font-normal text-light-on-surface-variant">
                No payment card was collected or charged online. {ORG_INFO.name} is an
                IRS-recognized 501(c)(3) charitable organization ({ORG_INFO.location}).
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => setConfirmedPledge(null)}
                  className="px-5 py-2.5 rounded-[8px] border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  Record Another Gift
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-deep transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              {/* Frequency Toggle */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-primary">Gift Frequency</span>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-[8px] bg-light-surface-container border border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => setFrequency('one-time')}
                    className={`py-2.5 px-4 rounded-[6px] font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                      frequency === 'one-time'
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`py-2.5 px-4 rounded-[6px] font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap ${
                      frequency === 'monthly'
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    Monthly Partner
                  </button>
                </div>
              </div>

              {/* Fund Selector */}
              <div className="flex flex-col gap-2">
                <label htmlFor="gift-fund" className="font-label text-label-lg text-light-primary">
                  Designate Your Support
                </label>
                <select
                  id="gift-fund"
                  value={fundId}
                  onChange={(e) => setFundId(e.target.value as FundId)}
                  className="w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                >
                  {GIVING_FUNDS.map((fund) => (
                    <option key={fund.id} value={fund.id}>
                      {fund.label}
                    </option>
                  ))}
                </select>
                <p className="text-label-sm font-normal text-light-on-surface-variant">
                  {activeFund.shortDesc}
                </p>
              </div>

              {/* Amount Presets */}
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-primary">
                  Select Amount (USD)
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {PRESET_AMOUNTS.map((amt) => {
                    const isSelected = selectedPreset === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => {
                          setSelectedPreset(amt);
                          setCustomAmount('');
                        }}
                        className={`py-2.5 px-2 rounded-[8px] border font-mono text-mono-md tabular-nums transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-light-secondary border-light-secondary text-light-on-secondary'
                            : 'bg-light-surface border-light-outline-variant text-light-primary hover:bg-light-surface-container-low'
                        }`}
                      >
                        ${amt}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setSelectedPreset('custom')}
                    className={`py-2.5 px-2 rounded-[8px] border font-label text-label-lg transition-colors cursor-pointer ${
                      selectedPreset === 'custom'
                        ? 'bg-light-secondary border-light-secondary text-light-on-secondary'
                        : 'bg-light-surface border-light-outline-variant text-light-primary hover:bg-light-surface-container-low'
                    }`}
                  >
                    Other
                  </button>
                </div>

                {selectedPreset === 'custom' && (
                  <div className="relative mt-1">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-mono-md text-light-on-surface-variant">
                      $
                    </span>
                    <input
                      type="number"
                      min="5"
                      step="1"
                      placeholder="Enter custom amount (min $5)"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      className="w-full rounded-[8px] border border-light-outline-variant bg-light-surface pl-8 pr-4 py-2.5 font-mono text-mono-md tabular-nums text-light-on-surface focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                )}

                {/* Grounded Impact Note */}
                <div className="mt-1 p-3.5 rounded-[8px] bg-impact-tint border border-light-outline-variant flex items-start gap-2.5">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    volunteer_activism
                  </span>
                  <p className="font-body text-body-md text-light-on-primary-container">
                    {activeAmount >= 5
                      ? getImpactNote(fundId, activeAmount)
                      : 'Enter an amount of $5 or more to preview how your gift supports this program.'}
                  </p>
                </div>
              </div>

              {/* Donor Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="donor-name" className="font-label text-label-lg text-light-primary">
                    Full Name
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    required
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="donor-email" className="font-label text-label-lg text-light-primary">
                    Email Address
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="you@example.org"
                    className="w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                  />
                </div>
              </div>

              {/* Optional Tribute */}
              <div className="flex flex-col gap-2">
                <label className="inline-flex items-center gap-2 text-body-md text-light-on-surface-variant cursor-pointer self-start">
                  <input
                    type="checkbox"
                    checked={showTribute}
                    onChange={(e) => setShowTribute(e.target.checked)}
                    className="w-4 h-4 rounded-sm border-light-outline text-light-primary focus:ring-light-primary"
                  />
                  <span>Dedicate this gift in honor or memory of someone</span>
                </label>
                {showTribute && (
                  <input
                    type="text"
                    value={tribute}
                    onChange={(e) => setTribute(e.target.value)}
                    placeholder="e.g., In honor of our grandmother"
                    className="w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
                  />
                )}
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-[8px] bg-light-secondary-container text-light-on-secondary-container text-body-md flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    error
                  </span>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Footer */}
              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-3">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined material-symbols-filled text-title-md"
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                  <span className="tabular-nums">
                    {activeAmount >= 5
                      ? `Confirm ${frequency === 'monthly' ? 'Monthly ' : ''}$${activeAmount.toLocaleString('en-US')} Pledge`
                      : 'Confirm Giving Pledge'}
                  </span>
                </button>
                <p className="text-center text-label-sm font-normal text-light-on-surface-variant">
                  Records a pledge receipt with direct giving instructions for {ORG_INFO.email}. No
                  card is charged on this page.
                </p>
              </div>

              {recentPledges.length > 0 && (
                <div className="pt-3 border-t border-light-outline-variant">
                  <p className="font-label text-label-sm text-light-on-surface-variant mb-2">
                    Your recent pledges saved in this browser
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {recentPledges.slice(0, 3).map((item) => (
                      <li
                        key={item.reference}
                        className="flex flex-wrap items-center justify-between gap-2 text-label-sm font-normal text-light-on-surface bg-light-surface-container-low px-3 py-2 rounded-[6px]"
                      >
                        <span className="font-mono tabular-nums text-light-primary">
                          {item.reference}
                        </span>
                        <span>{item.fundLabel}</span>
                        <span className="font-mono tabular-nums font-medium">
                          ${item.amount.toLocaleString('en-US')}
                          {item.frequency === 'monthly' ? '/mo' : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
