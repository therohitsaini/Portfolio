import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.ts'],
  theme: {
    extend: {
      colors: {
        charcoal: '#171916',
        surface: '#22241F',
        ivory: '#F4F0E8',
        sand: '#D7C8AE',
        ash: '#A5A39B',
        sage: { DEFAULT: '#78816A', deep: '#566048' },
        // `deep` is a darker tone of the same hue, for small text on ivory.
        terracotta: { DEFAULT: '#C16B45', deep: '#9C4F2E' },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        page: '90rem',
      },
      keyframes: {
        marquee: { to: { transform: 'translateX(-50%)' } },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        blink: {
          '0%, 80%, 100%': { opacity: '0.25' },
          '40%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 48s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 40s linear infinite',
        blink: 'blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
