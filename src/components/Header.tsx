import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { academicProfile } from '../data/profile';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Updates', href: '#updates' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({ darkMode, onToggleDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md transition-colors dark:border-night-line dark:bg-night/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${academicProfile.name} home`}
        >
          <span
            aria-hidden="true"
            className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden border border-ink/20 bg-gradient-to-br from-ink via-[#283f4a] to-cobalt font-sans text-xs font-black text-paper shadow-sm transition-transform group-hover:scale-[1.03] dark:border-paper/20"
          >
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-paper/40" />
            <span className="absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-paper/40" />
            <span className="absolute left-1.5 top-1.5 leading-none">
              {academicProfile.monogram[0]}
            </span>
            <span className="absolute bottom-1.5 right-1.5 leading-none">
              {academicProfile.monogram[1]}
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-tight text-ink dark:text-night-ink">
              {academicProfile.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-ink-muted sm:block dark:text-night-muted">
              Durham Physics · Quantum Optics
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-b border-transparent py-1 text-sm font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink dark:text-night-soft dark:hover:border-night-ink dark:hover:text-night-ink"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to warm paper theme' : 'Switch to dark theme'}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-card text-ink-soft transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-soft dark:hover:border-brass dark:hover:text-brass"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-card text-ink-soft dark:border-night-line dark:bg-night-card dark:text-night-soft"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-paper-card text-ink dark:border-night-line dark:bg-night-card dark:text-night-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-paper-card px-5 py-4 md:hidden dark:border-night-line dark:bg-night-deep">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-ink-soft hover:text-ink dark:text-night-soft dark:hover:text-night-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
