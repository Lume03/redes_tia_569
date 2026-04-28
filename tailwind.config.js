/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.10)',
        glow: '0 0 0 1px rgba(34, 197, 94, 0.22), 0 20px 45px rgba(34, 197, 94, 0.18)',
      },
      colors: {
        panel: '#0f172a',
        danger: '#dc2626',
        warning: '#f59e0b',
        success: '#16a34a',
        technical: '#2563eb',
      },
      animation: {
        'fade-up': 'fadeUp 320ms ease-out forwards',
        shimmer: 'shimmer 2.2s linear infinite',
        pulseglow: 'pulseGlow 2.8s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 0 rgba(34, 197, 94, 0))' },
          '50%': { filter: 'drop-shadow(0 0 10px rgba(34, 197, 94, 0.55))' },
        },
      },
    },
  },
  plugins: [],
};
