/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7F5EE',
        charcoal: '#182226',
        navy: {
          DEFAULT: '#0B1E28',
          card: '#111827',
          border: '#1E3440',
        },
        cyanbrand: {
          DEFAULT: '#0084B4',
          bright: '#00A8E8',
        },
        accent: {
          DEFAULT: '#F97316',
          hover: '#EA580C',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'tech-grid':
          'linear-gradient(to right, rgba(0, 168, 232, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 168, 232, 0.08) 1px, transparent 1px)',
        'light-grid':
          'linear-gradient(to right, rgba(24, 34, 38, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 34, 38, 0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '28px 28px',
        'grid-md': '40px 40px',
      },
    },
  },
  plugins: [],
};