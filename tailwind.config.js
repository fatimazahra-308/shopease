/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#4f46e5",
        brandDark: "#4338ca",
      },
    },
  },
  plugins: [],
};
