/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Dark mode is driven by the data-theme attribute + CSS variables
  // (see src/index.css), toggled from the header and persisted.
  theme: {
    extend: {
      fontFamily: {
        sans: ['Urbanist', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      colors: {
        navy: '#000A24',
        ink: '#0B1736',
        muted: '#5B6B8C',
        brand: { DEFAULT: '#0066FF', light: '#00A3FF', violet: '#6C4DFF' },
      },
      maxWidth: { wrap: '1220px' },
    },
  },
  plugins: [],
};
