import { useCallback, useEffect, useState } from 'react';
import { DonateModal } from './components/DonateModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LegalModal, StoryModal } from './components/LegalModal';
import { ProgramModal } from './components/ProgramModal';
import {
  AboutPage,
  AccountabilityPage,
  CampaignPage,
  ContactPage,
  ProgramsPage,
  StoriesPage,
} from './components/SubPages';
import {
  type FundId,
  type PageId,
  type ProgramItem,
  type SavedPledge,
  type StoryUpdate,
} from './data/missionData';

const PLEDGES_STORAGE_KEY = 'dlam_saved_pledges_v1';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'programs',
  'building-futures',
  'stories',
  'accountability',
  'contact',
];

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function loadSavedPledges(): SavedPledge[] {
  try {
    const raw = localStorage.getItem(PLEDGES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => readPageFromHash());
  const [donateState, setDonateState] = useState<{
    isOpen: boolean;
    fund: FundId;
    amount?: number;
  }>({ isOpen: false, fund: 'general', amount: 75 });
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedStory, setSelectedStory] = useState<StoryUpdate | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [recentPledges, setRecentPledges] = useState<SavedPledge[]>(() => loadSavedPledges());

  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash;
      if (!hash || hash === '#' || hash === '#/') {
        setActivePage('home');
        return;
      }
      if (hash.startsWith('#/')) {
        const nextPage = hash.slice(2) as PageId;
        if (VALID_PAGES.includes(nextPage)) {
          setActivePage(nextPage);
        }
      }
    };
    window.addEventListener('popstate', syncFromLocation);
    return () => window.removeEventListener('popstate', syncFromLocation);
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDonate = useCallback((fund: FundId = 'general', amount?: number) => {
    setDonateState({ isOpen: true, fund, amount });
  }, []);

  const handleCloseDonate = useCallback(() => {
    setDonateState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handlePledgeSaved = useCallback((pledge: SavedPledge) => {
    setRecentPledges((prev) => {
      const updated = [pledge, ...prev].slice(0, 10);
      try {
        localStorage.setItem(PLEDGES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-light-primary focus:text-light-on-primary focus:font-label"
      >
        Skip to main content
      </a>

      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDonate={handleOpenDonate}
      />

      <main id="top" className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenDonate={handleOpenDonate}
            onSelectProgram={setSelectedProgram}
          />
        )}
        {activePage === 'about' && (
          <AboutPage onNavigate={handleNavigate} onOpenDonate={handleOpenDonate} />
        )}
        {activePage === 'programs' && (
          <ProgramsPage
            onNavigate={handleNavigate}
            onOpenDonate={handleOpenDonate}
            onSelectProgram={setSelectedProgram}
          />
        )}
        {activePage === 'building-futures' && (
          <CampaignPage onNavigate={handleNavigate} onOpenDonate={handleOpenDonate} />
        )}
        {activePage === 'stories' && (
          <StoriesPage onNavigate={handleNavigate} onSelectStory={setSelectedStory} />
        )}
        {activePage === 'accountability' && (
          <AccountabilityPage
            onNavigate={handleNavigate}
            onOpenDonate={handleOpenDonate}
            recentPledges={recentPledges}
          />
        )}
        {activePage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectProgram={setSelectedProgram}
        onOpenLegal={setLegalDoc}
      />

      <DonateModal
        isOpen={donateState.isOpen}
        initialFund={donateState.fund}
        initialAmount={donateState.amount}
        onClose={handleCloseDonate}
        onPledgeSaved={handlePledgeSaved}
        recentPledges={recentPledges}
      />

      <ProgramModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onSupportProgram={(fund, suggestedAmount) => handleOpenDonate(fund, suggestedAmount)}
      />

      <StoryModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        onSupportFund={(fund) => handleOpenDonate(fund, 75)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
