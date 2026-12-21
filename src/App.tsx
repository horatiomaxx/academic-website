import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BioSection } from './components/BioSection';
import { ResearchAndPublicationsSection } from './components/ResearchAndPublicationsSection';
import { ConferencesSection } from './components/ConferencesSection';
import { TeachingSection } from './components/TeachingSection';
import { UpdatesAndExperience } from './components/UpdatesAndExperience';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('hw-academic-theme') === 'dark';
    }
    return false;
  });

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
        <Hero />
        <BioSection />
        <ResearchAndPublicationsSection />
        <ConferencesSection />
        <TeachingSection />
        <UpdatesAndExperience />
      </main>
      <Footer />
    </div>
  );
};

export default App;
