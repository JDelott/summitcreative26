/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1976D2", // Changed to blue from the hero
          dark: "#004BA0", // Darker shade for hover effects
        },
        secondary: {
          DEFAULT: "#63A4FF", // Lighter blue
          light: "#90CAF9",
          dark: "#1976D2",
        },
        accent: {
          DEFAULT: "#FFC107", // Keeping the accent yellow for highlights
          light: "#FFF350",
          dark: "#C79100",
        },
        blue: {
          500: "#1976D2",
          600: "#1565C0",
          700: "#0D47A1",
        },
      },
      screens: {
        xs: "480px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
    },
  },
  plugins: [],
};
