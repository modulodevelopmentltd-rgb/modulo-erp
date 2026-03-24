import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#006D6D',
          50: '#f0fefe',
          100: '#e1fdfd',
          200: '#c3fbfb',
          300: '#a5f9f9',
          400: '#87f7f7',
          500: '#006D6D',
          600: '#005959',
          700: '#004545',
          800: '#003131',
          900: '#001d1d',
        },
        accent: {
          DEFAULT: '#FF6B35',
          50: '#fff9f5',
          100: '#ffe7d9',
          200: '#ffd4bc',
          300: '#ffc29f',
          400: '#ffaf82',
          500: '#FF6B35',
          600: '#e55a2b',
          700: '#cc4921',
          800: '#b23817',
          900: '#99270d',
        },
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      container: {
        center: true,
        padding: '1rem',
      },
    },
  },
  plugins: [],
}

export default config
