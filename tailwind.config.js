/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        velvet: '#0d0d0d',
        gold: '#c6a96b',
        sand: '#f5e9d1',
        mist: '#c8c8c8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        luxe: '0 24px 80px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        noise:
          'radial-gradient(circle at top, rgba(198, 169, 107, 0.2), transparent 30%), radial-gradient(circle at bottom right, rgba(255, 255, 255, 0.08), transparent 20%)',
      },
    },
  },
  plugins: [],
};
