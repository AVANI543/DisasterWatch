/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./context/**/*.{js,jsx}"],
  theme: { extend: {
    colors: {
      ink: "#101827",
      panel: "#172235",
      muted: "#91A0B7",
      accent: "#48D6B5",
      warning: "#F4B860",
      danger: "#FF6B6B"
    },
    boxShadow: { glow: "0 0 35px rgba(72,214,181,.12)" }
  }},
  plugins: [],
};
