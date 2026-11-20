/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F4EEE4',
        'paper-deep': '#E9DFD0',
        ink: '#1A120B',
        cocoa: '#3B2416',
        'cocoa-deep': '#1E130C',
        honey: '#C28A4A',
        pistachio: '#70805B',
        berry: '#8F3D4A',
        line: 'rgba(26,18,11,0.14)',
        muted: 'rgba(26,18,11,0.62)',

        // Legacy aliases used by the existing inner pages
        'dark-choco': '#3B2416',
        'light-choco': '#8D6E63',
        cream: '#F4EEE4',
        mist: '#E9DFD0',
        accent: '#C28A4A',
        'warm-rose': '#8F3D4A',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        serif: ['"Bodoni Moda"', 'Georgia', 'serif'],
        display: ['"Bodoni Moda"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  plugins: [],
};
