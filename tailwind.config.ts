import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)"
        },
        accent: {
          blue: "var(--color-accent-blue)",
          cyan: "var(--color-accent-cyan)",
          purple: "var(--color-accent-purple)"
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)"
        },
        border: "var(--color-border)"
      },
      boxShadow: {
        glow: "0 0 20px #2563EB40",
        glowPurple: "0 0 24px #7C3AED55",
        glass: "0 20px 60px rgba(2, 8, 23, 0.35)"
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"]
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -18px, 0) scale(1.04)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" }
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.35)" },
          "50%": { boxShadow: "0 0 0 14px rgba(37, 99, 235, 0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        floatSlow: "floatSlow 10s ease-in-out infinite",
        shimmer: "shimmer 10s ease infinite",
        pulseGlow: "pulseGlow 2.2s ease-in-out infinite",
        marquee: "marquee 20s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
