import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        sand: "var(--sand)",
        ink: "var(--ink)",
        bronze: "var(--bronze)",
        midnight: "var(--midnight)",
        slate: "var(--slate)",
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        panel: "0 32px 90px rgba(10, 18, 38, 0.18)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(122, 91, 255, 0.18)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        "fade-up": "fade-up 0.85s ease-out both",
        shimmer: "shimmer 8s linear infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
