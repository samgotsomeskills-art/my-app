/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
 theme: {
  extend: {
    colors: {
      "dark-bg": "#1f2937",
      blue: {
        200: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
      },
    },
  },
},
darkMode: "class",
  plugins: [],
};