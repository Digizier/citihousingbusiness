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
        emeraldDeep: {
          950: '#041A14',
          900: '#07281F',
          800: '#0B3B2E',
          700: '#10503E',
          600: '#166852',
          100: '#E5F2EE',
          50: '#F2F9F7',
        },
        brassGold: {
          50: '#FBF7EE',
          100: '#F5EAD2',
          200: '#E9D2A0',
          300: '#DBB769',
          400: '#C99E4C',
          500: '#B58938',
          600: '#986F28',
          700: '#775520',
        },
        stoneCream: {
          50: '#FAF8F3',
          100: '#F3EFE6',
          200: '#E6DFD0',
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
