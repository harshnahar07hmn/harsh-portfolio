/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        jp: ['"Noto Serif JP"', '"Cormorant Garamond"', 'serif'],
      },
      colors: {
        paper: {
          50: '#F7F4EE',
          100: '#FCFAF6',
          200: '#EFEAE0',
          300: '#E3DBCB',
          400: '#D4C9B4',
        },
        ink: {
          950: '#14171B',
          900: '#1C1F24',
          800: '#2A2F37',
          700: '#3B424C',
          600: '#565E68',
          500: '#6E7681',
          400: '#8D949D',
          300: '#B4BAC1',
        },
        vermilion: {
          400: '#E06A59',
          500: '#D14B3A',
          600: '#B93C2D',
          700: '#9A2F23',
        },
        moss: {
          500: '#4A6B5D',
          600: '#3B574A',
        },
        twilight: {
          800: '#1A2029',
          900: '#12161D',
          950: '#0B0E13',
        },
      },
    },
  },
  plugins: [],
}
