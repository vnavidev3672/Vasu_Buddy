/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        buddyPrimary: "#ffb74d",
        buddySecondary: "#4caf50",
      },
    },
  },
  plugins: [],
};

