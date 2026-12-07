/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#EED9B5',
          light: '#FAF3E6',
          warm: '#FDE6C8',
        },
        crimson: {
          DEFAULT: '#AC1C1D',
          bright: '#E8292B',
          dark: '#6F0E0F',
          deep: '#380404',
        },
        jade: {
          DEFAULT: '#469980',
          dark: '#32725F',
          deep: '#1E4A3D',
          light: '#E6FDF4',
        },
        gold: {
          DEFAULT: '#CC902E',
          light: '#F9B449',
          dark: '#A27122',
        },
        ink: {
          DEFAULT: '#191B1C',
          deep: '#120D06',
          muted: '#595F61',
        },
        sky: {
          soft: '#B5CAEE',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', '"Arial Narrow"', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        brush: ['"East Sea Dokdo"', 'cursive'],
      },
      boxShadow: {
        card: '0 18px 40px -18px rgba(56, 4, 4, 0.75), inset 0 1px 0 rgba(249, 180, 73, 0.22)',
        'card-hover': '0 24px 60px -20px rgba(56, 4, 4, 0.9), 0 0 0 1px rgba(249, 180, 73, 0.35)',
        'gold-glow': '0 0 24px rgba(249, 180, 73, 0.55), 0 0 72px rgba(204, 144, 46, 0.32)',
        'crimson-glow': '0 0 40px rgba(172, 28, 29, 0.45)',
        panel: '0 24px 70px -30px rgba(18, 13, 6, 0.65)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'overlay-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'number-pop': {
          '0%': { opacity: '0', transform: 'scale(0.72)' },
          '60%': { opacity: '1', transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'gold-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 1px rgba(249,180,73,0.7), 0 0 24px rgba(249,180,73,0.35)' },
          '50%': { boxShadow: '0 0 0 3px rgba(249,180,73,0.9), 0 0 82px rgba(249,180,73,0.7)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 300ms ease-out both',
        'fade-up': 'fade-up 450ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'overlay-in': 'overlay-in 320ms ease-out both',
        'number-pop': 'number-pop 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'gold-pulse': 'gold-pulse 750ms ease-in-out',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 3.2s linear infinite',
      },
    },
  },
  plugins: [],
};
