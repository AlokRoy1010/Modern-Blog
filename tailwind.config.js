/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211d",
        muted: "#68756e",
        forest: "#245b45",
        cream: "#f7f8f4",
        lime: "#d8f36a"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 33, 29, 0.08)"
      }
    },
  },
  plugins: [],
};
