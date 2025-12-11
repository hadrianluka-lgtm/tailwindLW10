/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        'brand-blue': 'rgb(18, 20, 74)',
        'brand-dark': '#0f172a',
        'brand-primary': '#3b82f6',
        'brand-secondary': '#14b8a6',
        'brand-text': '#e2e2e2',
      },
      fontFamily: {
        'sans': ['Inter', 'Roboto', 'sans-serif'],
        'display': ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "linear-gradient(to right bottom, rgba(15, 23, 42, 0.9), rgba(18, 20, 74, 0.9))",
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
