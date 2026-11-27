/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './scripts/**/*.js'],
  theme: {
    screens: {
      sm: '640px',
      md: '701px',
      lg: '1001px',
      xl: '1280px'
    },
    extend: {
      colors: {
        ivory: '#FAF5ED',
        rose: '#DDA5AD',
        burgundy: '#792C43',
        gold: '#C3A477',
        brown: '#493A35',
        ink: '#342823',
        line: 'rgba(121, 44, 67, 0.17)'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        thai: ['Prompt', 'sans-serif'],
        sans: ['DM Sans', 'Prompt', 'sans-serif'],
        chonburi: ['Chonburi', 'Georgia', 'serif']
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        drawer: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
};
