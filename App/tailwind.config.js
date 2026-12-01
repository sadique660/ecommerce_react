/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: { extend: { colors: { brand: "#3bb77e", gold: "#fdc040", ink: "#17231d", muted: "#78847d", canvas: "#eaf2eb" } } },
  plugins: [],
};
