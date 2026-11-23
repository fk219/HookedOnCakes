/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FFF4E8',
        'paper-deep': '#F7E3CF',
        ink: '#2B1710',
        cocoa: '#4B2A1D',
        'cocoa-deep': '#24120C',
        honey: '#DFA14D',
        pistachio: '#7E9A5D',
        berry: '#C94F67',
        blush: '#F6C9C5',
        cream: '#FFE9D2',
        line: 'rgba(43,23,16,0.15)',
        muted: 'rgba(43,23,16,0.64)',

        // Legacy aliases used by the existing inner pages
        'dark-choco': '#4B2A1D',
        'light-choco': '#9B6F5D',
        cream: '#FFE9D2',
        mist: '#F7E3CF',
        accent: '#DFA14D',
        'warm-rose': '#C94F67',
      },
      fontFamily: {
        sans: ['"Nunito Sans"', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  plugins: [],
};
