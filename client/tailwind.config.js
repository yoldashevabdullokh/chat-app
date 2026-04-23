/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        telegram: {
          dark: '#0e1621',
          lightDark: '#17212b',
          blue: '#2b5278',
          lightBlue: '#2481cc',
          text: '#f5f5f5',
          subText: '#708499',
          messageLeft: '#182533',
          messageRight: '#2b5278',
        }
      }
    },
  },
  plugins: [],
}
