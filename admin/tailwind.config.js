/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-choco': '#4B2A1D',
        'light-choco': '#9B6F5D',
        cream: '#FFF4E8',
        mist: '#F7E3CF',
        ink: '#2B1710',
        accent: '#DFA14D',
        'warm-rose': '#C94F67',
        pistachio: '#7E9A5D',
        blush: '#F6C9C5',
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'sans-serif'],
        serif: ['"DM Serif Display"', 'serif'],
        display: ['"DM Serif Display"', 'serif'],
        hand: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
};
