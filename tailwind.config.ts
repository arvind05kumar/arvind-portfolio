import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          light: '#EFF6FF',
          border: '#BFDBFE',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F8FAFC',
          card: '#F9FAFB',
        },
      },
      boxShadow: {
        brutal: '3px 3px 0 0 #111827',
        'brutal-sm': '2px 2px 0 0 #111827',
        'brutal-md': '4px 4px 0 0 #111827',
        'brutal-lg': '6px 6px 0 0 #111827',
        soft: '0 8px 30px rgba(17, 24, 39, 0.06)',
        'soft-lg': '0 18px 45px rgba(17, 24, 39, 0.1)',
      },
    },
  },
  plugins: [],
};

export default config;
