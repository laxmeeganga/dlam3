import { useState, type FormEvent } from 'react';
import { SafeImage } from './SafeImage';
import {
  CAMPAIGN_PHASES,
  CAMPUS_HIGHLIGHTS,
  FAQ_ITEMS,
  IMPACT_STATS,
  MISSION_IMAGES,
  ORG_INFO,
  PROGRAMS,
  STORY_UPDATES,
  type FundId,
  type PageId,
  type ProgramItem,
  type SavedPledge,
  type StoryUpdate,
} from '../data/missionData';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  onBackHome: () => void;
}

function PageBanner({ kicker, title, subtitle, image, imageAlt, onBackHome }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <SafeImage
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/55"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-18 flex flex-col gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1 text-label-sm text-light-primary-container hover:text-gold-bright transition-colors self-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Home</span>
        </button>
        <span className="font-label text-label-sm text-gold-bright tracking-wider uppercase">
          {kicker}
        </span>
        <h1 className="font-headline text-display-md-mobile md:text-display-lg text-light-on-primary text-balance max-w-3xl">
          {title}
        </h1>
        <p className="font-body text-body-lg text-light-primary-container max-w-2xl text-pretty">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────── ABOUT US PAGE ─────────────────────────── */
export function AboutPage({
  onNavigate,
  onOpenDonate,
}: {
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageBanner
        kicker="Who We Are"
        title="A Mission Rooted in Compassion. A Commitment to Opportunity."
        subtitle="American generosity paired with trusted local leadership in India—building lasting dignity through education, clean water, vocational training, and elder care."
        image={MISSION_IMAGES.heroStudents}
        imageAlt="Smiling Indian schoolgirls in blue uniforms"
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-light-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant shadow-sm">
              <SafeImage
                src={MISSION_IMAGES.aboutBoy}
                alt="Young Indian schoolboy smiling warmly at a wooden classroom desk"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg md:text-display-md text-light-primary text-balance">
              Bridging American Donors &amp; Local Partnership in India
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {ORG_INFO.name} ({ORG_INFO.shortName}) is a Florida-based, IRS-recognized 501(c)(3)
              charitable organization (
              <span className="font-mono text-mono-md tabular-nums">EIN {ORG_INFO.ein}</span>)
              inspired by the Christian call to serve our neighbors with compassion and dignity.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Rather than imposing short-term solutions from afar, we partner directly with{' '}
              <strong className="text-light-primary">{ORG_INFO.partnerName} (DLCT)</strong> in
              India. DLCT brings cultural fluency, established community relationships, and
              on-the-ground stewardship across rural villages in Andhra Pradesh—ensuring every
              classroom, well, and workshop addresses real local priorities.
            </p>
          </div>
        </div>
      </section>

      {/* Partnership Model */}
      <section className="bg-impact-tint border-y border-light-outline-variant py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-primary">
              How Our Two Organizations Work Together
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="rounded-md bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-lg text-light-primary">
                  Divine Love American Mission (DLAM)
                </h3>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Florida, USA
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Mobilizes U.S. charitable giving, provides tax-deductible receipts under 501(c)(3)
                status, exercises grant oversight, and reports verified project milestones back to
                supporters.
              </p>
            </article>
            <article className="rounded-md bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-title text-title-lg text-light-primary">
                  Divine Love Charitable Trust (DLCT)
                </h3>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Andhra Pradesh, India
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Leads local implementation on the ground—coordinating student enrollment, drilling
                and maintaining rural water wells, guiding women&apos;s vocational cohorts, caring
                for elders, and advancing the Building Futures! campus.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-light-surface py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <h2 className="font-headline text-headline-lg text-light-primary">Guiding Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01.',
                title: 'Christian Compassion',
                text: 'Inspired by faith to love and serve our neighbors practically, welcoming every person with warmth and respect.',
              },
              {
                num: '02.',
                title: 'Human Dignity',
                text: 'Focusing on education, clean water, and trade skills so children, women, and elders thrive with lasting independence.',
              },
              {
                num: '03.',
                title: 'Local Partnership',
                text: 'Working alongside trusted Indian leaders who understand community needs and maintain long-term impact.',
              },
              {
                num: '04.',
                title: 'Faithful Stewardship',
                text: 'Honoring donor trust with transparent governance, clear reporting, and disciplined focus on mission priorities.',
              },
            ].map((val) => (
              <div
                key={val.num}
                className="p-6 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2"
              >
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {val.num}
                </span>
                <h3 className="font-title text-title-md text-light-primary">{val.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant py-14">
        <div className="max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg text-light-primary">
            Common Questions
          </h2>
          <div className="flex flex-col divide-y divide-light-outline-variant rounded-md bg-light-surface border border-light-outline-variant overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
                  >
                    <span className="font-title text-title-md text-light-primary">
                      {item.question}
                    </span>
                    <span
                      className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 font-body text-body-md text-light-on-surface-variant">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onOpenDonate('general', 75)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Partner With DLAM</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface transition-colors cursor-pointer"
            >
              <span>Contact Our Team</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────── OUR WORK PAGE ─────────────────────────── */
export function ProgramsPage({
  onNavigate,
  onOpenDonate,
  onSelectProgram,
}: {
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
  onSelectProgram: (program: ProgramItem) => void;
}) {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'Education', 'Clean Water', "Women's Empowerment", 'Elderly Care'];

  const visiblePrograms =
    filter === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);

  return (
    <>
      <PageBanner
        kicker="Our Work"
        title="Practical Programs That Open Doors"
        subtitle="Carried out alongside Divine Love Charitable Trust (DLCT) in India with faithful donor support."
        image={MISSION_IMAGES.supportChildren}
        imageAlt="Four smiling Indian schoolchildren in blue uniforms"
        onBackHome={() => onNavigate('home')}
      />

      {/* Impact Strip */}
      <section className="bg-impact-tint border-b border-light-outline-variant py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {IMPACT_STATS.map((stat) => (
            <div key={stat.id} className="flex items-start gap-3">
              <span
                className={`material-symbols-outlined text-headline-lg ${stat.iconClass} shrink-0`}
                aria-hidden="true"
              >
                {stat.icon}
              </span>
              <div>
                <p className="font-title text-title-lg text-light-primary tabular-nums">
                  {stat.value}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter & Program Showcases */}
      <section className="bg-light-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg text-light-primary">
              Core Program Areas
            </h2>
            <div
              className="flex flex-wrap items-center gap-1 p-1 rounded-[8px] bg-light-surface-container border border-light-outline-variant"
              role="tablist"
              aria-label="Filter programs"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 rounded-[6px] text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                    filter === cat
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            {visiblePrograms.map((program, idx) => (
              <article
                key={program.id}
                className="grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface shadow-sm items-stretch"
              >
                <div
                  className={`lg:col-span-5 min-h-[260px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon={program.icon}
                  />
                </div>
                <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-on-surface-variant">
                      <span className="font-label text-light-secondary">{program.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-light-primary">
                        {program.milestone} {program.milestoneLabel}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-lg text-light-primary">
                      {program.title}
                    </h3>
                    <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                      {program.fullDescription[0]}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {program.focusAreas.map((area, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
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
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => onOpenDonate(program.id, program.suggestedGift)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <span>Support {program.category}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        chevron_right
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProgram(program)}
                      className="inline-flex items-center gap-1 px-4 py-2.5 rounded-[8px] border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      <span>Program Brief</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────── BUILDING FUTURES! PAGE ─────────────────────────── */
export function CampaignPage({
  onNavigate,
  onOpenDonate,
}: {
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
}) {
  const [activePhase, setActivePhase] = useState(0);
  const [activeFacilityId, setActiveFacilityId] = useState(CAMPUS_HIGHLIGHTS[0].id);

  const selectedFacility =
    CAMPUS_HIGHLIGHTS.find((h) => h.id === activeFacilityId) ?? CAMPUS_HIGHLIGHTS[0];
  const currentPhase = CAMPAIGN_PHASES[activePhase];

  return (
    <>
      <section className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-6 md:p-10 lg:p-14 flex flex-col justify-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 text-label-sm text-light-primary-container hover:text-gold-bright transition-colors self-start cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Home</span>
            </button>
            <span className="inline-flex items-center px-3 py-1 rounded-sm bg-gold-bright text-gold-deep font-label text-label-sm uppercase tracking-wider self-start">
              Featured Four-Year Campaign
            </span>
            <h1 className="font-headline text-display-md-mobile md:text-display-lg text-light-on-primary tracking-tight">
              BUILDING FUTURES!
            </h1>
            <p className="font-headline text-headline-md text-gold-bright text-balance">
              A School Can Change More Than a Child&apos;s Day. It Can Change the Direction of a
              Life.
            </p>
            <p className="font-body text-body-lg text-light-primary-container text-pretty">
              DLAM and DLCT are advancing a four-year initiative to develop a Christian
              values-based K–12 school in {ORG_INFO.partnerLocation}, designed to serve up to 1,200
              students from underserved families.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold-soft text-gold-deep self-start">
              <span className="font-body text-body-md">
                Campaign Goal:{' '}
                <strong className="font-mono text-mono-md font-bold tabular-nums">
                  $2.1 million
                </strong>{' '}
                over four years
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenDonate('building-futures', 150)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Make a Campaign Gift</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[8px] border border-light-on-primary text-light-on-primary font-label text-label-lg hover:bg-navy-deep transition-colors cursor-pointer"
              >
                <span>Church &amp; Group Partnerships</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[340px]">
            <SafeImage
              src={MISSION_IMAGES.campaignCampus}
              alt="Architectural view of the Building Futures K-12 School campus in Tirupati District"
              className="w-full h-full object-cover"
              fallbackIcon="apartment"
            />
          </div>
        </div>
      </section>

      {/* Interactive Campus Facility Explorer */}
      <section className="bg-light-surface py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Campus Blueprint
            </span>
            <h2 className="font-headline text-headline-lg md:text-display-md text-light-primary">
              Designed for Whole-Child Learning
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Select any planned campus element below to read how it supports students and families
              in Tirupati District.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {CAMPUS_HIGHLIGHTS.map((item) => {
                const active = item.id === activeFacilityId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveFacilityId(item.id)}
                    aria-pressed={active}
                    className={`p-5 rounded-md border text-left flex flex-col gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary border-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container-low border-light-outline-variant text-light-primary hover:bg-impact-tint'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-headline-md ${
                        active ? 'text-gold-bright' : 'text-light-primary'
                      }`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="font-title text-title-lg tabular-nums">{item.title}</span>
                    <span
                      className={`font-body text-label-sm ${
                        active ? 'text-light-primary-container' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-md bg-impact-tint border border-light-outline-variant p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-display-md text-light-primary"
                  aria-hidden="true"
                >
                  {selectedFacility.icon}
                </span>
                <div>
                  <p className="font-label text-label-sm text-light-secondary">
                    {selectedFacility.phase}
                  </p>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    {selectedFacility.title} {selectedFacility.subtitle}
                  </h3>
                </div>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {selectedFacility.detail}
              </p>
              <button
                type="button"
                onClick={() => onOpenDonate('building-futures', 500)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity self-start cursor-pointer"
              >
                <span>Sponsor This Area</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Year Phased Development Plan */}
      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                Roadmap · $2.1M Goal
              </span>
              <h2 className="font-headline text-headline-lg text-light-primary">
                Four-Year Planned Milestones
              </h2>
            </div>
            <div className="flex flex-wrap gap-1 p-1 rounded-[8px] bg-light-surface border border-light-outline-variant">
              {CAMPAIGN_PHASES.map((phase, idx) => (
                <button
                  key={phase.year}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`px-4 py-2 rounded-[6px] font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    activePhase === idx
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {phase.year}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-md bg-light-surface border border-light-outline-variant p-6 md:p-8 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                {currentPhase.allocationLabel}
              </span>
              <span className="text-label-sm text-light-on-surface-variant">
                Planning allocation subject to verified construction progress
              </span>
            </div>
            <h3 className="font-headline text-headline-lg text-light-primary">
              {currentPhase.year}: {currentPhase.title}
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl">
              {currentPhase.focus}
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-light-outline-variant">
              {currentPhase.deliverables.map((d, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 p-4 rounded-[8px] bg-light-surface-container-low font-body text-body-md text-light-on-surface"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ways to Contribute */}
      <section className="bg-light-surface py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg text-light-primary">
            Ways to Support Building Futures!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {[
              {
                amount: 75,
                title: 'Learning & Library Supporter',
                desc: 'Helps equip central library shelving, reading materials, and student supplies.',
              },
              {
                amount: 500,
                title: 'Classroom Builder',
                desc: 'Contributes toward furnishings, desks, and lighting inside the 24 K–12 classrooms.',
              },
              {
                amount: 1000,
                title: 'Cornerstone Partner',
                desc: 'Accelerates major structural phases including science labs and the mid-day meal kitchen.',
              },
            ].map((tier) => (
              <div
                key={tier.amount}
                className="rounded-md border border-light-outline-variant bg-light-surface p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-headline-md text-light-primary tabular-nums">
                    ${tier.amount.toLocaleString('en-US')}
                  </span>
                  <h3 className="font-title text-title-md text-light-primary">{tier.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{tier.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDonate('building-futures', tier.amount)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Select ${tier.amount.toLocaleString('en-US')}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────── STORIES & UPDATES PAGE ─────────────────────────── */
export function StoriesPage({
  onNavigate,
  onSelectStory,
}: {
  onNavigate: (page: PageId) => void;
  onSelectStory: (story: StoryUpdate) => void;
}) {
  const [category, setCategory] = useState('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const categories = ['All', 'Campaign', 'Education', 'Clean Water', "Women's Empowerment"];
  const visibleStories =
    category === 'All'
      ? STORY_UPDATES
      : STORY_UPDATES.filter((story) => story.category === category);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    try {
      localStorage.setItem('dlam_newsletter_email', newsletterEmail.trim());
    } catch {
      // Ignore storage quota errors
    }
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <PageBanner
        kicker="Stories & Updates"
        title="Milestones From Our Shared Mission"
        subtitle="Progress updates on education, clean-water wells, women's vocational training, and the Building Futures! campus in Andhra Pradesh."
        image={MISSION_IMAGES.ctaGirls}
        imageAlt="Four smiling Indian schoolgirls in warm golden sunlight"
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-light-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-lg text-light-primary">Field Dispatches</h2>
            <div className="flex flex-wrap gap-1 p-1 rounded-[8px] bg-light-surface-container border border-light-outline-variant">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-[6px] text-label-sm transition-colors whitespace-nowrap cursor-pointer ${
                    category === cat
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {visibleStories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col rounded-md border border-light-outline-variant bg-light-surface overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-56 overflow-hidden">
                  <SafeImage
                    src={story.image}
                    alt={story.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon="article"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-label-sm font-normal text-light-on-surface-variant">
                    <span className="font-label text-light-secondary">{story.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{story.readTime}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-primary text-balance">
                    {story.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant flex-1 text-pretty">
                    {story.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-light-secondary hover:underline self-start pt-1 cursor-pointer"
                  >
                    <span>Read Full Update</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Newsletter Sign-up */}
      <section className="bg-impact-tint border-t border-light-outline-variant py-12">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-4">
          <h2 className="font-headline text-headline-lg text-light-primary">
            Receive Mission Updates
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
            We share periodic updates as Building Futures! milestones progress and programs with
            DLCT serve new students and families.
          </p>
          {newsletterSaved ? (
            <div className="p-4 rounded-[8px] bg-light-surface border border-light-outline-variant text-body-md text-success flex items-center gap-2">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                check_circle
              </span>
              <span>Thank you—your email preference has been saved locally.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="w-full max-w-md flex flex-col sm:flex-row gap-2.5"
              noValidate
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.org"
                aria-label="Email address for mission updates"
                className="flex-1 rounded-[8px] border border-light-outline-variant bg-light-surface px-4 py-2.5 font-body text-body-md text-light-on-surface focus:outline-2 focus:outline-light-primary"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-deep transition-colors whitespace-nowrap cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p role="alert" className="text-label-sm text-error">
              {newsletterError}
            </p>
          )}
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────── ACCOUNTABILITY PAGE ─────────────────────────── */
export function AccountabilityPage({
  onNavigate,
  onOpenDonate,
  recentPledges,
}: {
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
  recentPledges: SavedPledge[];
}) {
  const [copiedEin, setCopiedEin] = useState(false);

  const handleCopyEin = async () => {
    try {
      await navigator.clipboard.writeText(ORG_INFO.ein);
      setCopiedEin(true);
      window.setTimeout(() => setCopiedEin(false), 2000);
    } catch {
      setCopiedEin(false);
    }
  };

  return (
    <>
      <PageBanner
        kicker="Trust & Transparency"
        title="Accountability & Stewardship"
        subtitle="Donors deserve clear information about our mission, leadership, programs, and responsible use of funds."
        image={MISSION_IMAGES.campaignCampus}
        imageAlt="Building Futures K-12 campus overview"
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-light-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg text-light-primary">
              Verified IRS 501(c)(3) Nonprofit Status
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {ORG_INFO.name} ({ORG_INFO.shortName}) is recognized by the Internal Revenue Service
              as a tax-exempt 501(c)(3) charitable organization headquartered in {ORG_INFO.location}.
              Contributions support qualified educational, clean water, vocational, and elder care
              initiatives carried out in partnership with {ORG_INFO.partnerName} (DLCT) in India.
            </p>

            <div className="flex flex-col gap-4 pt-2">
              <h3 className="font-title text-title-lg text-light-primary">
                Our Four Stewardship Commitments
              </h3>
              {[
                {
                  step: '01.',
                  title: 'Donor Intent & Designation',
                  detail:
                    'Gifts designated toward Building Futures! or a specific core program are tracked cleanly and honored in alignment with board oversight.',
                },
                {
                  step: '02.',
                  title: 'Cross-Border Grant Vetting',
                  detail:
                    'Funds transferred to Divine Love Charitable Trust (DLCT) support documented budgets, site needs, and defined program deliverables.',
                },
                {
                  step: '03.',
                  title: 'Honest, Grounded Reporting',
                  detail:
                    'We share both achieved milestones (12 wells, 1,000+ students enrolled, 150 women trained) and multi-year goals transparently without exaggeration.',
                },
                {
                  step: '04.',
                  title: 'Accessible Documentation',
                  detail:
                    'IRS determination details and annual mission summaries are available upon request to donors, partner churches, and institutional grantmakers.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-start gap-4"
                >
                  <span className="font-mono text-mono-md text-light-secondary tabular-nums shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="font-title text-title-md text-light-primary">{item.title}</h4>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-md border border-light-outline-variant bg-impact-tint p-6 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-headline-md text-gold-deep"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <h3 className="font-title text-title-md uppercase tracking-wide text-light-primary">
                  Organization Record
                </h3>
              </div>
              <dl className="flex flex-col gap-3 text-body-md divide-y divide-light-outline-variant">
                <div className="pt-2 first:pt-0">
                  <dt className="text-label-sm text-light-on-surface-variant">Legal Name</dt>
                  <dd className="text-light-primary font-medium mt-0.5">{ORG_INFO.name}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-label-sm text-light-on-surface-variant">Tax Classification</dt>
                  <dd className="text-light-primary font-medium mt-0.5">
                    IRS 501(c)(3) Public Charity
                  </dd>
                </div>
                <div className="pt-3 flex items-center justify-between gap-2">
                  <div>
                    <dt className="text-label-sm text-light-on-surface-variant">
                      Employer Identification Number
                    </dt>
                    <dd className="font-mono text-title-md text-light-primary tabular-nums mt-0.5">
                      {ORG_INFO.ein}
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEin}
                    className="px-3 py-1.5 rounded-[6px] border border-light-primary bg-light-surface text-label-sm text-light-primary hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copiedEin ? 'Copied EIN' : 'Copy EIN'}
                  </button>
                </div>
                <div className="pt-3">
                  <dt className="text-label-sm text-light-on-surface-variant">Headquarters</dt>
                  <dd className="text-light-primary mt-0.5">{ORG_INFO.location}</dd>
                </div>
                <div className="pt-3">
                  <dt className="text-label-sm text-light-on-surface-variant">
                    Implementing Partner (India)
                  </dt>
                  <dd className="text-light-primary mt-0.5">
                    {ORG_INFO.partnerName} ({ORG_INFO.partnerShortName})
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={`mailto:${ORG_INFO.email}?subject=Request%20for%20DLAM%20Accountability%20Documents`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-navy-deep transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                  <span>Request Official Documentation</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenDonate('general', 100)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Give With Confidence</span>
                </button>
              </div>
            </div>

            {recentPledges.length > 0 && (
              <div className="rounded-md border border-light-outline-variant bg-light-surface p-6 flex flex-col gap-3">
                <h3 className="font-title text-title-md text-light-primary">
                  Your Local Pledge History
                </h3>
                <ul className="flex flex-col gap-2">
                  {recentPledges.map((p) => (
                    <li
                      key={p.reference}
                      className="p-3 rounded-[8px] bg-light-surface-container-low border border-light-outline-variant text-body-md flex flex-col gap-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-label-sm text-light-primary tabular-nums">
                          {p.reference}
                        </span>
                        <span className="font-mono text-mono-md font-medium text-light-secondary tabular-nums">
                          ${p.amount.toLocaleString('en-US')}
                          {p.frequency === 'monthly' ? '/mo' : ''}
                        </span>
                      </div>
                      <span className="text-label-sm font-normal text-light-on-surface-variant">
                        {p.fundLabel} · {p.createdAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

/* ─────────────────────────── CONTACT PAGE ─────────────────────────── */
export function ContactPage({
  onNavigate,
}: {
  onNavigate: (page: PageId) => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please write a brief message (at least 10 characters).');
      return;
    }
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ORG_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <PageBanner
        kicker="Contact Us"
        title="We Welcome Your Questions & Partnership"
        subtitle="Connect with Divine Love American Mission regarding donations, Building Futures!, church partnerships, or tax receipts."
        image={MISSION_IMAGES.programEducation}
        imageAlt="Smiling Indian schoolgirl at her classroom desk"
        onBackHome={() => onNavigate('home')}
      />

      <section className="bg-light-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-md border border-light-outline-variant bg-light-surface p-6 md:p-8 shadow-sm">
            {submitted ? (
              <div className="flex flex-col gap-4 py-4">
                <span
                  className="material-symbols-outlined text-display-md text-success"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <h2 className="font-headline text-headline-lg text-light-primary">
                  Message Prepared
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  Thank you, <strong className="text-light-primary">{name}</strong>. Your inquiry
                  about <strong className="text-light-primary">{topic}</strong> has been validated.
                  You can also email our office directly at{' '}
                  <a
                    href={`mailto:${ORG_INFO.email}?subject=${encodeURIComponent(topic)}`}
                    className="text-light-secondary underline"
                  >
                    {ORG_INFO.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-[8px] border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low self-start cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <h2 className="font-headline text-headline-lg text-light-primary">
                  Send a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="font-label text-label-lg text-light-primary">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="rounded-[8px] border border-light-outline-variant px-3.5 py-2.5 text-body-md focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="font-label text-label-lg text-light-primary">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.org"
                      className="rounded-[8px] border border-light-outline-variant px-3.5 py-2.5 text-body-md focus:outline-2 focus:outline-light-primary"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-topic" className="font-label text-label-lg text-light-primary">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="rounded-[8px] border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md focus:outline-2 focus:outline-light-primary"
                  >
                    <option>General Question</option>
                    <option>Building Futures! Campaign</option>
                    <option>Church or Organization Partnership</option>
                    <option>Donor Receipts &amp; Tax Information</option>
                    <option>Accountability Documentation</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="font-label text-label-lg text-light-primary">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you connect with DLAM and DLCT?"
                    className="rounded-[8px] border border-light-outline-variant px-3.5 py-2.5 text-body-md focus:outline-2 focus:outline-light-primary resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="p-3 rounded-[8px] bg-light-secondary-container text-light-on-secondary-container text-body-md"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity self-start cursor-pointer"
                >
                  <span>Send Message</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </form>
            )}
          </div>

          {/* Direct Details */}
          <aside className="lg:col-span-5 rounded-md border border-light-outline-variant bg-light-surface-container-low p-6 md:p-8 flex flex-col gap-5">
            <h3 className="font-title text-title-lg text-light-primary">Direct Contact Details</h3>
            <ul className="flex flex-col gap-4 text-body-md text-light-on-surface-variant">
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">U.S. Office</p>
                  <p>{ORG_INFO.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-title text-title-md text-light-primary">Email</p>
                  <a
                    href={`mailto:${ORG_INFO.email}`}
                    className="text-light-secondary hover:underline break-all"
                  >
                    {ORG_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-label-sm font-label text-light-primary hover:underline self-start cursor-pointer"
                  >
                    {copiedEmail ? 'Email copied' : 'Copy email address'}
                  </button>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-headline-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">Telephone</p>
                  <p className="font-mono text-mono-md tabular-nums">{ORG_INFO.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 pt-3 border-t border-light-outline-variant">
                <span
                  className="material-symbols-outlined text-headline-md text-gold-deep shrink-0"
                  aria-hidden="true"
                >
                  handshake
                </span>
                <div>
                  <p className="font-title text-title-md text-light-primary">Partner Field Region</p>
                  <p>
                    {ORG_INFO.partnerName} ({ORG_INFO.partnerShortName}) · {ORG_INFO.partnerLocation}
                  </p>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
