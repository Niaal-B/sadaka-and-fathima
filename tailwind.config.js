export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        gold: '#b39152',
        goldsoft: '#c6a967',
        ink: '#4a5568',
        navy: '#3d4a6b',
        taupe: '#b8a48c',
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
