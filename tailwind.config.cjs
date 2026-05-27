/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "sans-serif"],
        display: ["'Sora'", "sans-serif"],
      },
      colors: {
        saffron: {
          50:  "#fff8f0",
          100: "#fff0dc",
          200: "#ffdcb0",
          300: "#ffc278",
          400: "#ff9a3c",
          500: "#FF671F",
          600: "#e5500a",
          700: "#bf3d06",
        },
        forest: {
          50:  "#edfbf3",
          100: "#d3f5e3",
          200: "#a9eacb",
          300: "#6fd9a8",
          400: "#33c07e",
          500: "#129E59",
          600: "#0e8049",
          700: "#0c673c",
        },
        cream: "#fdf8f2",
      },
    },
  },
  plugins: [],
};
