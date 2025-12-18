/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        'brand-blue': 'rgb(18, 20, 74)',
        'brand-text': '#e2e2e2',
      },
      fontFamily: {
        'sans': ['Roboto', 'sans-serif'],
        'display': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
