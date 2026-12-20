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
        paper: {
          50: '#F7F4EE',
          100: '#EFEAE0',
          200: '#E3DDD1',
        },
        ink: {
          950: '#111318',
          900: '#1C1F24',
          700: '#3E434C',
          500: '#6B727C',
        },
        vermilion: {
          500: '#D14B3A',
          600: '#B53B2C',
        },
        sage: {
          600: '#4A6B5D',
        },
      },
    },
  },
  plugins: [],
}
