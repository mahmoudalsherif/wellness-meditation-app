/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          50:  "#f4f7f4", 100: "#e6ede6", 200: "#ccdacc",
          300: "#a8bfa8", 400: "#7d9e7d", 500: "#5c7f5c",
          600: "#476547", 700: "#3a523a", 800: "#2f422f", 900: "#273727",
        },
        mist: {
          50:  "#f5f7f8", 100: "#eaeff1", 200: "#d2dde2",
          300: "#afc2cb", 400: "#85a3b0", 500: "#668798",
          600: "#526e7e", 700: "#445967", 800: "#3b4c57", 900: "#34414a",
        },
        cream: "#fdf9f4",
        parchment: "#f7f3ec",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        body:    ["'DM Sans'", "sans-serif"],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        soft:   "0 2px 20px 0 rgba(60,60,40,0.06)",
        medium: "0 8px 40px 0 rgba(60,60,40,0.10)",
        deep:   "0 20px 60px 0 rgba(60,60,40,0.15)",
        phone:  "0 30px 80px -10px rgba(40,50,40,0.35)",
      },
      animation: {
        "float":      "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "fade-up":    "fadeUp 0.7s ease forwards",
        "fade-in":    "fadeIn 0.6s ease forwards",
        "breathe":    "breathe 4s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        float:    { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-14px)" } },
        fadeUp:   { from: { opacity: "0", transform: "translateY(28px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        fadeIn:   { from: { opacity: "0" }, to: { opacity: "1" } },
        breathe:  { "0%, 100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.04)" } },
        pulseSoft:{ "0%, 100%": { opacity: "0.55" }, "50%": { opacity: "1" } },
      },
    },
  },
  plugins: [],
};
