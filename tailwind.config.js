/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#13ec5b",
        "primary-dark": "#0ea640",
        "background-light": "#f6f8f6",
        "background-dark": "#102216",
        "surface-dark": "#162f1f", // Using a consistent dark surface color
        "surface-light": "#ffffff",
        "card-dark": "#193322",
        "error": "#ef4444",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Noto Sans", "sans-serif"],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
