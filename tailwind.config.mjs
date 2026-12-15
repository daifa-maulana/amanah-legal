/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A192F',
          light: '#14213D',
        },
        paper: '#F7F9FB',
        slate: '#475569',
        brass: {
          DEFAULT: '#C5A059',
          light: '#D4B579',
        },
        oxblood: '#7A2E2E',
        line: '#E2E8F0',
      },
      fontFamily: {
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        body: ['"Montserrat"', 'system-ui', 'sans-serif'],
        mono: ['"Montserrat"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
