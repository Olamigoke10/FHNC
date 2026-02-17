/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      letterSpacing: {
        "section": "0.12em",
        "tight-wide": "0.02em",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)",
        "soft-lg": "0 4px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 30px -5px rgba(0, 0, 0, 0.04)",
        "soft-xl": "0 10px 40px -10px rgba(0, 0, 0, 0.1)",
        "inner-soft": "inset 0 1px 2px 0 rgba(0, 0, 0, 0.03)",
      },
      clipPath: {
        "custom-arrow": "polygon(0 0, 100% 0, 100% 100%, 50% 100%, 0 100%)",
      },
    },
  },
  safelist: ["blob-1", "blob-2", "blob-3"],
  plugins: [],
}

