/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
       
        // Pulled from the Samra logo (metallic gold on black)
        gold: {
          light: "#F6D77A",
          DEFAULT: "#E7B83A",
          dark: "#A67C12",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#121212",
          card: "#181818",
          line: "#2A2A2A",
        },
        cream: "#F5F0E6",
         paper: "#EFEFEC",
brass: "#7A5A0A",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #F6D77A 0%, #E7B83A 45%, #A67C12 100%)",
      },
      boxShadow: {
        gold: "0 10px 40px -10px rgba(231, 184, 58, 0.35)",
      },
    },
  },
  plugins: [],
};
