import { useState } from 'react';
import { SafeImage } from './SafeImage';
import {
  CAMPUS_HIGHLIGHTS,
  IMPACT_STATS,
  MISSION_IMAGES,
  ORG_INFO,
  PROGRAMS,
  type CampusHighlight,
  type FundId,
  type PageId,
  type ProgramItem,
} from '../data/missionData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenDonate: (fund?: FundId, amount?: number) => void;
  onSelectProgram: (program: ProgramItem) => void;
}

export function HomePage({ onNavigate, onOpenDonate, onSelectProgram }: HomePageProps) {
  const [selectedHighlight, setSelectedHighlight] = useState<CampusHighlight | null>(null);

  const toggleHighlight = (item: CampusHighlight) => {
    setSelectedHighlight((prev) => (prev?.id === item.id ? null : item));
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-navy-deep">
        <SafeImage
          src={MISSION_IMAGES.heroStudents}
          alt="Smiling Indian schoolgirls in blue uniforms standing together in warm morning sunlight"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackIcon="school"
        />
        {/* Directional Deep Navy Scrim for WCAG AA Contrast */}
        <div
          className="absolute inset-0 bg-navy-deep/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-deep/95 lg:via-navy-deep/80 lg:to-navy-deep/30"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24 lg:py-28">
          <div className="max-w-2xl flex flex-col gap-6">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Give a Child the Chance to{' '}
              <span className="text-gold-bright">Build a Brighter Future</span>
            </h1>

            <p className="font-body text-body-lg text-light-on-primary text-pretty max-w-prose">
              Across underserved communities in India, too many children face poverty and limited
              access to quality education. Divine Love American Mission brings compassionate donors
              together with trusted local partners to help children learn, families gain
              opportunity, and communities build a stronger future.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('building-futures')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
              >
                <span>Support Building Futures!</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] border border-light-on-primary bg-navy-deep/75 text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
              >
                <span>See the Difference We Make</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>

            {/* Trust & Partnership Strip */}
            <div className="pt-4 border-t border-light-on-primary/20 flex items-start sm:items-center gap-2.5 text-light-primary-container">
              <span
                className="material-symbols-outlined text-title-lg text-gold-bright shrink-0"
                aria-hidden="true"
              >
                verified_user
              </span>
              <p className="font-body text-body-md text-light-on-primary">
                Florida-based 501(c)(3) nonprofit{' '}
                <span className="text-gold-bright px-1" aria-hidden="true">
                  •
                </span>{' '}
                <span className="font-mono text-mono-md tabular-nums">EIN {ORG_INFO.ein}</span>{' '}
                <span className="text-gold-bright px-1" aria-hidden="true">
                  •
                </span>{' '}
                Working with our India-based partner, {ORG_INFO.partnerName}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. About DLAM ("Who We Are") */}
      <section id="about" className="bg-light-surface py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Photo Frame */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-light-outline-variant shadow-sm">
              <SafeImage
                src={MISSION_IMAGES.aboutBoy}
                alt="Young Indian schoolboy smiling warmly at a wooden classroom desk"
                className="w-full h-72 md:h-80 object-cover"
                fallbackIcon="person"
                fallbackLabel="Divine Love American Mission student"
              />
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-col gap-2 border-l-2 border-gold pl-4">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
                Who We Are
              </span>
              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
                A Mission Rooted in Compassion. A Commitment to Opportunity.
              </h2>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              Divine Love American Mission (DLAM) is a US-based charitable organization inspired by
              the Christian call to serve our neighbors with compassion and dignity. In partnership
              with Divine Love Charitable Trust (DLCT) in India, we support practical programs that
              help vulnerable children receive an education, women develop income-generating skills,
              and rural communities gain access to essential resources.
            </p>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
              Our work is made possible by people who believe that every person deserves the
              opportunity to live with dignity, develop their abilities, and build a hopeful future.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] border border-light-primary bg-light-surface text-light-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Get to Know DLAM</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Impact Statistics ("Our Impact at a Glance") */}
      <section
        id="impact"
        className="bg-impact-tint border-y border-light-outline-variant py-10 md:py-12"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Section Label */}
            <div className="lg:col-span-3">
              <h2 className="font-label text-title-md uppercase tracking-wide text-light-primary">
                Our Impact at a Glance
              </h2>
            </div>

            {/* 4 Stat Pillars */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {IMPACT_STATS.map((stat) => (
                <div key={stat.id} className="flex items-start gap-3">
                  <span
                    className={`material-symbols-outlined text-display-md ${stat.iconClass} shrink-0`}
                    aria-hidden="true"
                  >
                    {stat.icon}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span
                      className={
                        stat.valueIsTitle
                          ? 'font-title text-title-md text-light-primary'
                          : 'font-title text-headline-md text-light-primary tabular-nums'
                      }
                    >
                      {stat.value}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center font-body text-body-md italic text-light-on-surface-variant pt-4 border-t border-light-outline-variant">
            These are important milestones in work carried out by DLAM and DLCT with donor support.
            We are committed to sharing updates as the mission grows.
          </p>
        </div>
      </section>

      {/* 4. What We Do */}
      <section id="programs" className="bg-light-surface py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary">
              Core Programs
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-primary text-balance">
              What We Do
            </h2>
          </div>

          {/* 4 Program Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="flex flex-col h-full rounded-md bg-light-surface border border-light-outline-variant overflow-hidden shadow-sm transition-shadow duration-state-change ease-state-change hover:shadow-md"
              >
                <div className="overflow-hidden h-44 shrink-0">
                  <SafeImage
                    src={program.image}
                    alt={program.imageAlt}
                    className="w-full h-44 object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-[1.03]"
                    fallbackIcon={program.icon}
                    fallbackLabel={program.title}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <header className="flex flex-col gap-2">
                    <span
                      className={`material-symbols-outlined text-headline-md ${program.iconColorClass}`}
                      aria-hidden="true"
                    >
                      {program.icon}
                    </span>
                    <h3 className="font-title text-title-md text-light-primary">{program.title}</h3>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant flex-1 text-pretty">
                    {program.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-light-secondary hover:underline pt-1 self-start cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary rounded-sm"
                  >
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chevron_right
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => onNavigate('programs')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-[8px] bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-navy-deep whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Explore Our Work</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Featured Flagship Campaign: BUILDING FUTURES! */}
      <section id="building-futures" className="bg-light-primary text-light-on-primary">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Large School Campus Visual */}
          <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[540px]">
            <SafeImage
              src={MISSION_IMAGES.campaignCampus}
              alt="Architectural view of the Building Futures K-12 School campus in Tirupati District, Andhra Pradesh, India"
              className="w-full h-full object-cover"
              fallbackIcon="apartment"
              fallbackLabel="Building Futures! K–12 School Campus"
            />
          </div>

          {/* Campaign Details */}
          <div className="lg:col-span-6 p-6 md:p-10 lg:p-12 flex flex-col justify-center gap-6">
            <div className="flex flex-col items-start gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-sm bg-gold-bright text-gold-deep font-label text-label-sm uppercase tracking-wider">
                Featured Campaign
              </span>

              <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-primary tracking-tight">
                BUILDING FUTURES!
              </h2>

              <p className="font-headline text-headline-md text-gold-bright text-balance">
                A School Can Change More Than a Child&apos;s Day. It Can Change the Direction of a
                Life.
              </p>

              <p className="font-body text-body-md text-light-primary-container text-pretty">
                DLAM and DLCT are advancing BUILDING FUTURES!, a four-year initiative to develop a
                Christian values-based K–12 school in Tirupati District, Andhra Pradesh, India.
              </p>
            </div>

            {/* 6 Campus Highlights Grid */}
            <div className="flex flex-col gap-3 py-4 border-y border-light-on-primary/20">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CAMPUS_HIGHLIGHTS.map((item) => {
                  const isSelected = selectedHighlight?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleHighlight(item)}
                      aria-pressed={isSelected}
                      className={`flex flex-col items-center text-center gap-1 p-2 rounded-[8px] transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright ${
                        isSelected
                          ? 'bg-navy-deep ring-1 ring-gold-bright'
                          : 'bg-navy-deep/50 hover:bg-navy-deep/80'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-headline-md text-gold-bright"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="font-title text-title-md text-light-on-primary tabular-nums">
                        {item.title}
                      </span>
                      <span className="font-body text-label-sm text-light-primary-container">
                        {item.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedHighlight && (
                <div className="p-3.5 rounded-[8px] bg-navy-deep/85 border border-gold-bright/40 flex items-start justify-between gap-3 text-left">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-gold-bright">
                      {selectedHighlight.title} {selectedHighlight.subtitle} ·{' '}
                      {selectedHighlight.phase}
                    </span>
                    <p className="font-body text-body-md text-light-on-primary">
                      {selectedHighlight.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedHighlight(null)}
                    aria-label="Close facility detail"
                    className="text-light-primary-container hover:text-light-on-primary p-1 cursor-pointer shrink-0"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Campaign Goal Pill & CTAs */}
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2.5 rounded-full bg-gold-soft text-gold-deep self-start">
                <span className="font-body text-body-md">
                  Campaign Goal:{' '}
                  <strong className="font-mono text-mono-md font-bold tabular-nums">
                    $2.1 million
                  </strong>{' '}
                  over four years
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('building-futures')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
                >
                  <span>Explore Building Futures!</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDonate('building-futures', 150)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] border border-light-on-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-navy-deep whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
                >
                  <span>Make a Gift</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Your Support Matters & Trust and Transparency */}
      <section id="trust" className="bg-light-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Why Your Support Matters */}
          <article className="lg:col-span-7 flex flex-col md:flex-row gap-6 rounded-md bg-light-surface border border-light-outline-variant p-6 items-center">
            <div className="w-full md:w-5/12 shrink-0 overflow-hidden rounded-[8px]">
              <SafeImage
                src={MISSION_IMAGES.supportChildren}
                alt="Four smiling Indian schoolchildren standing together in blue uniforms"
                className="w-full h-52 object-cover"
                fallbackIcon="groups"
                fallbackLabel="Students supported by DLAM and DLCT"
              />
            </div>
            <div className="flex flex-col gap-3 flex-1">
              <header>
                <h2 className="font-title text-title-lg uppercase tracking-wide text-light-primary">
                  Why Your Support Matters
                </h2>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                A donation is more than a financial contribution. It is a practical expression of
                belief in another person&apos;s potential. Your support helps turn compassion into
                classrooms, access to water, useful skills, and care for neighbors who might
                otherwise be overlooked.
              </p>
              <footer className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDonate('general', 75)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
                >
                  <span>Give With Purpose</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chevron_right
                  </span>
                </button>
              </footer>
            </div>
          </article>

          {/* Trust & Transparency */}
          <article className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-md bg-light-surface border border-light-outline-variant p-6">
            <div className="flex flex-col gap-3">
              <header className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-headline-md text-gold-deep shrink-0"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                  <h2 className="font-title text-title-md uppercase tracking-wide text-light-primary">
                    Trust &amp; Transparency
                  </h2>
                </div>
                <span className="font-mono text-label-sm px-2.5 py-1 rounded-[8px] bg-light-primary-container text-light-on-primary-container tabular-nums shrink-0">
                  501(c)(3)
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                DLAM is an IRS-recognized 501(c)(3) charitable organization (
                <span className="font-mono tabular-nums">EIN {ORG_INFO.ein}</span>). We believe
                donors deserve clear information about our mission, leadership, programs, and use of
                funds. We are committed to sharing project updates and reporting on progress.
              </p>
            </div>
            <footer className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('accountability')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] border border-light-primary text-light-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-low whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Accountability Report</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </footer>
          </article>
        </div>
      </section>

      {/* 7. Final Emotional Donation CTA */}
      <section id="donate" className="relative overflow-hidden bg-navy-deep">
        <SafeImage
          src={MISSION_IMAGES.ctaGirls}
          alt="Four smiling Indian schoolgirls in blue uniforms standing together in warm golden sunlight"
          className="absolute inset-0 w-full h-full object-cover object-left"
          fallbackIcon="volunteer_activism"
        />
        <div
          className="absolute inset-0 bg-navy-deep/85 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-deep/30 lg:via-navy-deep/85 lg:to-navy-deep/95"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20 flex justify-end">
          <div className="max-w-xl flex flex-col gap-5">
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-gold-bright text-balance">
              Your Generosity Can Help Open Doors
            </h2>
            <p className="font-body text-body-lg text-light-on-primary text-pretty">
              A child&apos;s future should be shaped by their gifts and determination—not limited by
              the circumstances into which they were born. Stand with DLAM and DLCT. Help make
              education, opportunity, and compassionate care possible.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenDonate('building-futures', 75)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-light-secondary text-light-on-secondary font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
              >
                <span>Stand With DLAM and DLCT</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
