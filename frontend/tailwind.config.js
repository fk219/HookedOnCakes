/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-choco': '#543310',
        'light-choco': '#A28B55',
      },
    },
  },
  plugins: [],
};
