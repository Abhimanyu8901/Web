/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        birthday: {
          primary: '#FF69B4',   // Primary Pink
          soft: '#FFB6C1',      // Soft Pink
          light: '#FFD1DC',     // Light Pink
          baby: '#FCE4EC',      // Baby Pink
          rose: '#E91E63',      // Rose Pink
          darkrose: '#C2185B',  // Dark Rose
          purple: '#CE93D8',    // Soft Purple
          night: '#150820',     // Cinematic night deep base
          nightDark: '#0e0417',
          nightPlum: '#2b0938',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        handwriting: ['"Dancing Script"', 'cursive'],
        sans: ['"Poppins"', 'sans-serif'],
        display: ['"Outfit"', 'sans-serif']
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'heartbeat': 'heartbeat 1.2s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'sparkle-twinkle': 'twinkle 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)', filter: 'drop-shadow(0 0 12px rgba(255, 105, 180, 0.6))' },
          '50%': { opacity: '1', transform: 'scale(1.04)', filter: 'drop-shadow(0 0 24px rgba(233, 30, 99, 0.8))' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.18)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.14)' },
          '70%': { transform: 'scale(1)' },
        },
        twinkle: {
          '0%': { opacity: '0.3', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1.2)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(233, 30, 99, 0.15)',
        'glass-hover': '0 12px 40px 0 rgba(233, 30, 99, 0.25)',
        'pink-glow': '0 0 25px rgba(255, 105, 180, 0.5)',
        'rose-glow': '0 0 35px rgba(233, 30, 99, 0.6)',
        'polaroid': '0 10px 25px -5px rgba(233, 30, 99, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
