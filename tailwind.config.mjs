/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Deep Midnight & Royal Blue Palette (msscaffolding-style rich elegant blue)
        navy: {
          950: '#020617', // Deepest Midnight Background
          900: '#071120', // Midnight Canvas
          850: '#0B172B', // Dark Blue Card Surface
          800: '#0F203C', // Elevated Card
          750: '#162C4E', // Highlighting Border
          700: '#1D4ED8', // Deep Royal Blue
          600: '#2563EB', // Electric Royal Blue Primary
          500: '#3B82F6', // Accent Blue
          400: '#60A5FA', // Sky Accent
          300: '#93C5FD',
          200: '#BFDBFE',
          100: '#E0EDFF',
          50: '#EFF6FF',
        },
        amber: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        telemetry: {
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          'Poppins',
          'system-ui',
          '-apple-system',
          'sans-serif',
        ],
        heading: [
          'Poppins',
          '"Plus Jakarta Sans"',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
