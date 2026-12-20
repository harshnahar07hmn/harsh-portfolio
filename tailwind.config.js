/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        alabaster: {
          50: '#FAF8F5',
          100: '#F4F0EA',
          200: '#EAE3D9',
        },
        crimson: {
          500: '#C83E37',
          600: '#B02E28',
          700: '#8F221D',
        },
        ink: {
          950: '#141417',
          900: '#1C1C21',
          600: '#52525B',
          400: '#8E8E98',
        },
      },
    },
  },
  plugins: [],
}
