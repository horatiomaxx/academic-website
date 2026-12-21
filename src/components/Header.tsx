import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { academicProfile } from '../data/profile';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Research & Publications', href: '#research' },
  { label: 'Conferences', href: '#conferences' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Updates', href: '#updates' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC<HeaderProps> = ({ darkMode, onToggleDarkMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/85 backdrop-blur-md transition-colors dark:border-night-line dark:bg-night/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#"
          className="focus:outline-none"
          aria-label={`${academicProfile.name} home`}
        >
          <span className="font-serif text-lg font-semibold tracking-tight text-ink dark:text-night-ink">
            {academicProfile.name}
          </span>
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
