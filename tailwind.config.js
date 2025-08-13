/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#66b3ff",   // Soft blue for accents
          DEFAULT: "#0066cc", // Primary Dmpolin blue
          dark: "#003366"     // Deep blue for contrast
        },
        secondary: {
          light: "#ffcc66",   // Warm gold highlight
          DEFAULT: "#ff9900", // Vibrant orange-gold
          dark: "#cc7a00"
        },
        neutral: {
          light: "#f5f5f5",   // Backgrounds
          DEFAULT: "#e5e5e5",
          dark: "#333333"     // Headings & text
        }
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0, 0, 0, 0.08)",
        strong: "0 8px 20px rgba(0, 0, 0, 0.15)"
      }
    }
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio")
  ]
};
