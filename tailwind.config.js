import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'src/**/*.{js,ts,jsx,tsx}'),
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f4efe4',
          deep: '#ebe0cf',
          card: '#fffaf1',
        },
        ink: {
          DEFAULT: '#201d18',
          soft: '#4f493e',
          muted: '#766f62',
        },
        line: '#d8cab5',
        cobalt: '#2f527a',
        brass: '#9a743d',
        oxblood: '#8b3a2f',
        moss: '#4f634f',
        night: {
          DEFAULT: '#131210',
          deep: '#1b1916',
          card: '#211e1a',
          line: '#332e27',
          ink: '#f2ece1',
          soft: '#c2b9aa',
          muted: '#8f8678',
        },
      },
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
