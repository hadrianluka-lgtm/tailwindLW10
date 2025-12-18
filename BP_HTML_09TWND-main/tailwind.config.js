/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a', // Slate 900
        'brand-darker': '#020617', // Slate 950
        'brand-primary': '#6366f1', // Indigo 500
        'brand-secondary': '#ec4899', // Pink 500
        'brand-accent': '#22d3ee', // Cyan 400
        'brand-text': '#f8fafc', // Slate 50
        'brand-text-muted': '#94a3b8', // Slate 400
      },
      fontFamily: {
        'sans': ['Roboto', 'sans-serif'],
        'display': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
