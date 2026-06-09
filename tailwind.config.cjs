/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Exo 2"', 'sans-serif'],
        body: ['Jost', 'sans-serif'],
        brand: ['Orbitron', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        'neon-cyan': '#00f5ff',
        'neon-magenta': '#ff006e',
        'neon-purple': '#8b5cf6',
        'neon-green': '#39ff14',
        'neon-yellow': '#f59e0b',
        'dark-bg': '#030314',
        'dark-secondary': '#08081a',
        'dark-card': '#0d0d24',
        'dark-border': 'rgba(0, 245, 255, 0.12)',
        'text-base': '#e2e8f0',
        'text-muted': '#64748b',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0,245,255,0.2), 0 0 20px rgba(0,245,255,0.05)' },
          '50%': { boxShadow: '0 0 25px rgba(0,245,255,0.5), 0 0 50px rgba(0,245,255,0.15)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        orbitX: {
          '0%': { transform: 'rotateX(70deg) rotateZ(0deg)' },
          '100%': { transform: 'rotateX(70deg) rotateZ(360deg)' },
        },
        scanline: {
          '0%': { top: '-5%' },
          '100%': { top: '105%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        glitch1: {
          '0%, 100%': { clipPath: 'inset(40% 0 61% 0)', transform: 'translate(-4px, 0)' },
          '20%': { clipPath: 'inset(92% 0 1% 0)', transform: 'translate(4px, 0)' },
          '40%': { clipPath: 'inset(43% 0 1% 0)', transform: 'translate(-4px, 0)' },
          '60%': { clipPath: 'inset(25% 0 58% 0)', transform: 'translate(4px, 0)' },
          '80%': { clipPath: 'inset(54% 0 7% 0)', transform: 'translate(-4px, 0)' },
        },
        glitch2: {
          '0%, 100%': { clipPath: 'inset(40% 0 61% 0)', transform: 'translate(4px, 0)' },
          '20%': { clipPath: 'inset(92% 0 1% 0)', transform: 'translate(-4px, 0)' },
          '40%': { clipPath: 'inset(43% 0 1% 0)', transform: 'translate(4px, 0)' },
          '60%': { clipPath: 'inset(25% 0 58% 0)', transform: 'translate(-4px, 0)' },
          '80%': { clipPath: 'inset(54% 0 7% 0)', transform: 'translate(4px, 0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          from: { opacity: '0', transform: 'translateX(-24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          from: { opacity: '0', transform: 'translateX(24px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'float-reverse': 'floatReverse 5s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'float-delayed': 'float 5s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        marquee: 'marquee 25s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse-slow': 'spinReverse 15s linear infinite',
        'orbit-x': 'orbitX 8s linear infinite',
        scanline: 'scanline 4s linear infinite',
        blink: 'blink 1.2s step-start infinite',
        'fade-in-up': 'fadeInUp 0.7s ease forwards',
        'fade-in-left': 'fadeInLeft 0.7s ease forwards',
        'fade-in-right': 'fadeInRight 0.7s ease forwards',
      },
      backgroundImage: {
        'grid-dark': "linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
};
