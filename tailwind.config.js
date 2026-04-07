/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': '#f6f9fc',
        'surface': '#ffffff',
        'primary': '#0a1f44',
        'primary-light': '#1e3a6f',
        'accent': '#2563eb',
        'text-dark': '#0b1e2e',
        'text-light': '#4b5563',
        'border': '#e2e8f0',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'radius': '28px',
        'radius-sm': '18px',
      },
      boxShadow: {
        'sm': '0 10px 25px -5px rgba(0,0,0,0.03)',
        'md': '0 20px 30px -10px rgba(0,0,0,0.05)',
        'lg': '0 30px 50px -15px rgba(0,0,0,0.1)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(145deg, #2563eb, #7c3aed)',
      },
    },
  },
  plugins: [],
}