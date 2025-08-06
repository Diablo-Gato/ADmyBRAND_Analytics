/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
      },
      colors: {
        midnight: '#151929',
        neonBlue: '#01F7F7',
        hyperPink: '#FF0A7A',
        vividPurple: '#A259FF',
        aquaTeal: '#00FFA3',
        cyberViolet: '#6F00A9',
      },
      boxShadow: {
        glow: '0 0 20px rgba(1,247,247,0.5)',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
