/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-dark': '#051833',
        'navy-header': '#072246',
        'navy-card': '#0d3261',
        'navy-light': '#13437f',
        navy: {
          DEFAULT: '#0a274c',
          dark: '#051833',
          header: '#072246',
          card: '#0d3261',
          light: '#13437f',
        },
        'saffron-bright': '#FF9933',
        'saffron-light': '#FFB366',
        'saffron-dark': '#D35400',
        saffron: {
          DEFAULT: '#E67E22',
          bright: '#FF9933',
          light: '#FFB366',
          dark: '#D35400',
        },
        'maroon-light': '#9E2A2A',
        'maroon-dark': '#541010',
        maroon: {
          DEFAULT: '#7A1C1C',
          light: '#9E2A2A',
          dark: '#541010',
        },
        'gold-bright': '#F5C538',
        'gold-light': '#F8E08C',
        'gold-dark': '#B8860B',
        'gold-metallic': '#C5A059',
        gold: {
          DEFAULT: '#DFAB26',
          bright: '#F5C538',
          light: '#F8E08C',
          dark: '#B8860B',
          metallic: '#C5A059',
        },
        cream: {
          DEFAULT: '#FAF8F5',
          light: '#FFFFFF',
          dark: '#F3EFE6',
        },
        'ivory': '#FDFBF7',
        'ivory-dark': '#F4EFE6',
        ivory: {
          DEFAULT: '#FDFBF7',
          dark: '#F4EFE6',
        },
        'sandstone': '#D7D1ED',
        'sandstone-light': '#EBE7F7',
        'sandstone-dark': '#A197C7',
        sandstone: {
          DEFAULT: '#D7D1ED',
          light: '#EBE7F7',
          dark: '#A197C7',
        }
      },
      fontFamily: {
        tiro: ['"Tiro Devanagari Hindi"', 'serif'],
        noto: ['"Noto Serif Devanagari"', 'serif'],
        mukta: ['"Mukta"', 'sans-serif'],
        poppins: ['"Poppins"', 'sans-serif'],
      },
      animation: {
        'bell-swing': 'bellSwing 3s ease-in-out infinite',
        'diya-glow': 'diyaGlow 2s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
      },
      keyframes: {
        bellSwing: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(5deg)' },
          '75%': { transform: 'rotate(-5deg)' },
        },
        diyaGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8', filter: 'drop-shadow(0 0 4px rgba(223, 171, 38, 0.6))' },
          '50%': { transform: 'scale(1.1)', opacity: '1', filter: 'drop-shadow(0 0 12px rgba(245, 197, 56, 1))' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ticker: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}

