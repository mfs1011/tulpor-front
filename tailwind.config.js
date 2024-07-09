/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "green-400": "#FF6529",
        "green-500": "#FF4700",
        "green-600": "#DA3D00"
      }
    },
  },
  plugins: [
      require('@tailwindcss/forms')
  ],
  darkMode: 'class',
}

