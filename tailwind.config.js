/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Apna Drive Brand Spectrum Tokens
        'brand-navy': '#0B2545',
        'brand-dark': '#070F1E',
        'brand-card': '#0F172A',
        'brand-card-hover': '#1E293B',
        'brand-gold': '#F59E0B',
        'brand-lime': '#84CC16',
        'brand-green': '#10B981',
        'brand-cyan': '#0EA5E9',
        'brand-blue': '#2563EB',
        'brand-orange': '#F97316',
        // Legacy Mapped Aliases (Seamless backwards compatibility)
        ink: '#070F1E',
        ash: '#0F172A',
        slate: '#1E293B',
        bone: '#F8FAFC',
        'bone-dim': '#94A3B8',
        gold: '#F59E0B',
        'gold-dim': '#B45309',
        'gold-light': '#FCD34D',
        carbon: '#1E293B',
        wa: '#25D366',
        'wa-dark': '#1DA851',
        'red-brand': '#EF4444',
        'red-hover': '#DC2626',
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
        'bento': '8px',
        'brand': '12px',
        'brand-lg': '20px',
      },
      boxShadow: {
        'brand-glow': '0 0 25px -5px rgba(14, 165, 233, 0.3)',
        'brand-gold-glow': '0 0 25px -5px rgba(245, 158, 11, 0.3)',
        'brand-card': '0 10px 30px -10px rgba(7, 15, 30, 0.8)',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 50s linear infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'shimmer': 'shimmer 2s infinite',
        'slide-in-left': 'slideInLeft 0.5s ease-out forwards',
        'counter': 'counter 2s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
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
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(30px)' },
          '50%': { opacity: '1', filter: 'blur(40px)' },
        },
      },
      backgroundImage: {
        'drive-gradient': 'linear-gradient(135deg, #F59E0B 0%, #84CC16 50%, #10B981 100%)',
        'wheel-gradient': 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #84CC16 50%, #10B981 100%)',
        'ink-gradient': 'linear-gradient(180deg, #0B2545 0%, #070F1E 100%)',
        'spectrum-gradient': 'linear-gradient(135deg, #06B6D4 0%, #10B981 25%, #F59E0B 50%, #F97316 75%, #2563EB 100%)',
        'navy-glass': 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(7, 15, 30, 0.95) 100%)',
      },
      screens: {
        'xs': '375px',
      },
    },
  },
  plugins: [],
}

