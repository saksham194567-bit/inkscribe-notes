/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        kalam: ['Kalam', 'cursive'],
        caveat: ['Caveat', 'cursive'],
        indie: ['"Indie Flower"', 'cursive'],
        patrick: ['"Patrick Hand"', 'cursive'],
        architect: ['"Architects Daughter"', 'cursive'],
      },
      colors: {
        parchment: {
          50: '#fdfbf7',
          100: '#f9f6ed',
          200: '#f3ebd6',
          300: '#ebdcb8',
          400: '#e1c693',
          500: '#d5ac6d',
        },
        ink: {
          blue: '#1b3a8a',
          navy: '#0f172a',
          black: '#18181b',
          pencil: '#4b5563',
          red: '#b91c1c',
          green: '#15803d',
        }
      },
      boxShadow: {
        'page': '0 10px 30px -5px rgba(0, 0, 0, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.08)',
        'page-lift': '0 20px 40px -10px rgba(0, 0, 0, 0.2), 0 8px 16px -4px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}

