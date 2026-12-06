/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#07111e',
        panel: '#101f32',
        frost: '#90e7ff',
        token: '#55ffac'
      },
      boxShadow: {
        ice: '0 0 26px rgba(114,222,255,.24)',
        token: '0 0 26px rgba(85,255,172,.2)'
      }
    }
  },
  plugins: []
}
