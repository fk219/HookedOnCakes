/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'dark-choco': '#422D16', // Rich deep roasted cocoa
        'light-choco': '#8D6E63', // Soft cinnamon chocolate
        cream: '#FAF8F5', // Luxurious warm vanilla cream
        mist: '#F3EFE9', // Velvet pastry cream
        ink: '#261C14', // Ultra dark roasted cocoa beans
        accent: '#D9A05B', // Sweet warm golden honey amber
        'warm-rose': '#E0A39A', // Delicate strawberry/raspberry blush
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        display: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
};
