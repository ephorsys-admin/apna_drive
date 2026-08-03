/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        ash: '#111111',
        slate: '#1C1C1C',
        bone: '#E8E2D5',
        gold: '#C9A84C',
        'gold-dim': '#7A6130',
        'gold-light': '#F0D98C',
        carbon: '#161616',
        wa: '#25D366',
        'wa-dark': '#1DA851',
        'red-brand': '#C0392B',
        'red-hover': '#A93226',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-sm': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1' }],
        'display-md': ['clamp(3.5rem, 7vw, 6rem)', { lineHeight: '1' }],
        'display-lg': ['clamp(4rem, 9vw, 8rem)', { lineHeight: '0.95' }],
        'display-xl': ['clamp(5rem, 12vw, 10rem)', { lineHeight: '0.9' }],
      },
      borderRadius: {
        'bento': '2px',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 50s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'shimmer': 'shimmer 2s infinite',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'counter': 'counter 2s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A84C 0%, #F0D98C 50%, #C9A84C 100%)',
        'ink-gradient': 'linear-gradient(180deg, #0A0A0A 0%, #161616 100%)',
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
}
