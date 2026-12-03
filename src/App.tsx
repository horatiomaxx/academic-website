import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BioSection } from './components/BioSection';
import { ResearchSection } from './components/ResearchSection';
import { PublicationsSection } from './components/PublicationsSection';
import { UpdatesAndExperience } from './components/UpdatesAndExperience';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('hw-academic-theme') === 'dark';
    }
    return false;
  });

  const [subsetFilter, setSubsetFilter] = useState<{ ids: string[]; label: string } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('hw-academic-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('hw-academic-theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen text-ink transition-colors dark:text-night-ink">
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />
      <main>
        <Hero darkMode={darkMode} />
        <BioSection />
        <ResearchSection
          onSelectTopicFilter={(ids, label) => setSubsetFilter({ ids, label })}
        />
        <PublicationsSection
          subsetFilter={subsetFilter}
          onClearSubsetFilter={() => setSubsetFilter(null)}
        />
        <UpdatesAndExperience />
      </main>
      <Footer />
    </div>
  );
};

export default App;
