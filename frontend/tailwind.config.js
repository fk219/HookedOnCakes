/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#0C0708',
        'paper-deep': '#160D0F',
        ink: '#F8E9D8',
        cocoa: '#2A1417',
        'cocoa-deep': '#080405',
        honey: '#E7B45E',
        pistachio: '#9BB27B',
        berry: '#FF3F6F',
        blush: '#5C1F2C',
        cream: '#1B0F11',
        line: 'rgba(248,233,216,0.16)',
        muted: 'rgba(248,233,216,0.62)',

        // Legacy aliases used by the existing inner pages
        'dark-choco': '#2A1417',
        'light-choco': '#B39A8F',
        mist: '#1B0F11',
        accent: '#FF3F6F',
        'warm-rose': '#E7B45E',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['"Gilda Display"', 'Georgia', 'serif'],
        display: ['"Gilda Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  plugins: [],
};
