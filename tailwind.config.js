/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#05070B',
        navy: {
          950: '#070B14',
          900: '#0A1120',
          800: '#0F1A30',
          700: '#162544',
        },
        electric: '#087BFF',
        cyanGlow: '#00D9FF',
        ice: '#E6F2FF',
        mist: '#94A6BE',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(8, 123, 255, 0.45)',
        cyan: '0 0 36px -8px rgba(0, 217, 255, 0.4)',
        glass: '0 24px 64px -20px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
