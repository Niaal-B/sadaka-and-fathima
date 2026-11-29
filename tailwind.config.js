export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        gold: '#94661f',
        goldsoft: '#c09650',
        ink: '#4a1f2e',
        navy: '#5a2b38',
        taupe: '#8c6a55',
        wine: '#6d1d3b',
        plum: '#4a1329',
        blush: '#b4687f',
        cream: '#fbf3ea',
        sand: '#dcc2a6',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        venue: ['Parisienne', 'cursive'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
