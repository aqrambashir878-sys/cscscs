/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#080e1b', panel: '#101c30', frost: '#69e2ff', token: '#adf75a',
        ember: '#ff8a3d', steel: '#9aabc2', ink: '#edf4ff',
      },
      fontFamily: { sans: ['Geologica', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      screens: { compact: '600px', wide: '1328px', cinema: '1650px' },
      boxShadow: {
        ice: '0 12px 35px -18px rgba(105,226,255,.35)',
        token: '0 10px 30px -16px rgba(173,247,90,.32)',
        panel: '0 16px 40px -20px rgba(0,0,0,.55)',
      },
    },
  },
  plugins: [],
};
