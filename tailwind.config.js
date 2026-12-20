/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        stark: {
          950: '#080A0F',
          900: '#0F131C',
          850: '#151B28',
        },
        arc: {
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
        },
        crimson: {
          500: '#EF4444',
          600: '#DC2626',
        },
        titanium: {
          400: '#F59E0B',
        },
      },
    },
  },
  plugins: [],
}
