/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          coral: "#FF6B6B",
          teal: "#4ECDC4",
          gold: "#FFE66D",
          purple: "#A78BFA",
          blue: "#60A5FA",
        },
        bg: {
          primary: "#FAFBFC",
          secondary: "#F4F6F8",
          accent: "#FFFFFF",
        },
        text: {
          primary: "#1A1A2E",
          secondary: "#64748B",
          muted: "#94A3B8",
        },
      },
      fontFamily: {
        heading: ["TT Travels Next", "sans-serif"],
        body: ["Open Sans", "sans-serif"],
      },
      backgroundImage: {
        "gradient-hero":
          "linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 50%, #FFE66D 100%)",
        "gradient-card": "linear-gradient(120deg, #A78BFA 0%, #60A5FA 100%)",
        "gradient-cta": "linear-gradient(90deg, #FF6B6B 0%, #FF8E53 100%)",
      },
      animation: {
        "gradient-shift": "gradient-shift 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out",
        "fade-in": "fade-in 0.8s ease-out",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,107,107,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(255,107,107,0.8)" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

