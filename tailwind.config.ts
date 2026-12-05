import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Royal Obsidian & Gold Contrast Palette (Citi Housing Official Crest Gold)
        emeraldDeep: {
          950: '#090D16',
          900: '#0F172A',
          800: '#162033',
          700: '#1E293B',
          600: '#334155',
          100: '#EDF1F7',
          50: '#F8FAFC',
        },
        brassGold: {
          50: '#FBF8EE',
          100: '#F6EFD5',
          200: '#EDDCAA',
          300: '#DFC47D',
          400: '#D4AD3F',
          500: '#B8891A',
          600: '#9F7211',
          700: '#7E570C',
        },
        stoneCream: {
          50: '#FCFBF7',
          100: '#F6F2E8',
          200: '#E8DFCA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
