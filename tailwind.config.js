/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        laju: {
          rose: "#B7727C",
          "rose-deep": "#8C4A54",
          "rose-light": "#E7C6C3",
          "rose-pale": "#F4E4E2",
          cream: "#FBF7F3",
          sand: "#F4ECE4",
          mist: "#F1EDEA",
          ink: "#2B2320",
          "ink-soft": "#544942",
        },
      },
      fontFamily: {
        display: ["'Outfit'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(43, 35, 32, 0.15)",
        card: "0 10px 40px -15px rgba(140, 74, 84, 0.25)",
        glow: "0 0 0 1px rgba(183,114,124,0.15), 0 20px 50px -20px rgba(183,114,124,0.35)",
      },
      backgroundImage: {
        "laju-arch": "radial-gradient(circle at 50% 0%, rgba(231,198,195,0.55), rgba(251,247,243,0) 70%)",
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
