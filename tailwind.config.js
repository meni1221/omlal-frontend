/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: 'var(--color-blue-700)',
          blueBright: 'var(--color-blue-500)',
          orange: 'var(--color-orange-500)',
          orangeSoft: 'var(--color-orange-300)',
          bg: 'var(--color-bg)',
          navy: 'var(--color-navy)',
        },
      },
      fontFamily: {
        display: ['Secular One', 'Heebo', 'system-ui', 'sans-serif'],
        body: ['Rubik', 'Heebo', 'system-ui', 'sans-serif'],
        numeric: ['Rubik', 'Heebo', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 18px 40px -18px rgba(20, 33, 61, 0.35)',
        pop: '0 10px 30px -10px rgba(23, 70, 200, 0.45)',
      },
      keyframes: {
        'card-in': {
          '0%': { opacity: '0', transform: 'translateY(24px) scale(0.96) rotate(-2deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1) rotate(0)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
      },
      animation: {
        'card-in': 'card-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'pulse-soft': 'pulse-soft 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
