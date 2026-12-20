/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#060608',
          900: '#0C0C10',
          850: '#121218',
          800: '#191922',
          700: '#262633',
        },
        amberaccent: {
          400: '#FBBF24',
          500: '#F59E0B',
        },
        cyanaccent: {
          400: '#22D3EE',
          500: '#06B6D4',
        },
      },
    },
  },
  plugins: [],
}
