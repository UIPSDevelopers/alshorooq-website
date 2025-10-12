/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"], // <- include all JS/JSX files
  theme: {
    extend: {
      colors: {
        primary: "#0077CC",
        secondary: "#004A80",
        accent: "#00AEEF",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
