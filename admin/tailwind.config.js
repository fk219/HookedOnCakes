/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-choco': '#F8E9D8',
        'light-choco': '#B39A8F',
        cream: '#1A0F11',
        mist: '#251417',
        ink: '#F8E9D8',
        accent: '#FF3F6F',
        'warm-rose': '#E7B45E',
        pistachio: '#9BB27B',
        blush: '#5C1F2C',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"Gilda Display"', 'serif'],
        display: ['"Gilda Display"', 'serif'],
      },
    },
  },
  plugins: [],
};
