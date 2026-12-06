/** @type {import('tailwindcss').Config} */
const brand = {
  crimson: {
    300: '#ff9aad',
    400: '#ff6b80',
    500: '#f03553',
    600: '#d12b48',
    700: '#af1838',
    900: '#4d101d',
  },
  purple: {
    300: '#c4b5f8',
    400: '#9b7ff5',
    500: '#8b6fef',
    600: '#7a5fe0',
    700: '#6b4fcf',
    900: '#241a4a',
  },
  forest: {
    300: '#86dfae',
    400: '#5fce91',
    500: '#3fa66f',
    600: '#2f8f60',
    700: '#246f4c',
    900: '#10291d',
  },
  platinum: {
    300: '#e2e6ea',
    400: '#c8d0dc',
    500: '#aeb8c6',
    600: '#8f9aaa',
    700: '#697485',
    900: '#20242c',
  },
}

module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand,
        // Legacy token names retained for compatibility, mapped into the brand palette.
        'galaxy-bg': '#0a0a0a',
        'galaxy-bg-secondary': '#1a1a1a',
        'galaxy-bg-accent': '#0d0d0d',
        'galaxy-red': brand.crimson[500],
        'galaxy-red-secondary': brand.crimson[600],
        'galaxy-red-accent': brand.crimson[400],
        'galaxy-purple': brand.purple[500],
        'galaxy-navy': brand.purple[900],
        'galaxy-text': '#e0e0e0',
        'galaxy-text-secondary': '#a0a0a0',
        'galaxy-text-accent': brand.crimson[500],

        // Sunrise gradient colors (DARRIUS GRATE), kept inside the site palette
        'sunrise-orange': brand.crimson[400],
        'sunrise-yellow': brand.platinum[400],
        'sunrise-pink': brand.crimson[300],

        // Sunset gradient colors (CR1MS0N-Operator)
        'sunset-red': brand.crimson[500],
        'sunset-purple': brand.purple[500],
        'sunset-navy': brand.purple[900],
      },
      backgroundImage: {
        'sunrise-gradient': `linear-gradient(135deg, ${brand.crimson[400]} 0%, ${brand.platinum[400]} 50%, ${brand.crimson[300]} 100%)`,
        'sunset-gradient': `linear-gradient(135deg, ${brand.crimson[500]} 0%, ${brand.purple[500]} 50%, ${brand.purple[900]} 100%)`,
        'galaxy-gradient': `linear-gradient(135deg, ${brand.crimson[500]} 0%, ${brand.purple[500]} 50%, ${brand.purple[900]} 100%)`,
      },
      fontFamily: {
        'display': ['var(--display)'],
        'sans': ['Inter', 'Helvetica', 'Arial', 'sans-serif'],
        'mono': ['var(--mono)'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: `0 0 5px ${brand.crimson[500]}, 0 0 10px ${brand.crimson[500]}, 0 0 15px ${brand.crimson[500]}` },
          '100%': { boxShadow: `0 0 10px ${brand.crimson[500]}, 0 0 20px ${brand.crimson[500]}, 0 0 30px ${brand.crimson[500]}` },
        },
      },
    },
  },
  plugins: [],
}
