/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Garante que ele lê a pasta src e todos os arquivos .jsx
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}