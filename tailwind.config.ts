import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "Montserrat", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          50: "#F8F8F9",
          100: "#EFEFF1",
          200: "#E2E2E6",
          300: "#C8C8CE",
          400: "#9A9AA3",
          500: "#6C6C75",
          600: "#46464D",
          700: "#28282C",
          800: "#18181B",
          900: "#0A0A0B",
        },
        // Multi-color accent system — each dashboard section gets its own identity
        indigo: { brand: "#4F46E5", soft: "#EEF0FF" },
        violet: { brand: "#8B5CF6", soft: "#F4EEFF" },
        emerald: { brand: "#10B981", soft: "#E6FBF3" },
        amber: { brand: "#F59E0B", soft: "#FFF6E5" },
        rose: { brand: "#EC4899", soft: "#FFEBF4" },
        cyan: { brand: "#06B6D4", soft: "#E0F8FB" },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10,10,11,0.04), 0 1px 1px rgba(10,10,11,0.03)",
        card: "0 1px 3px rgba(10,10,11,0.04), 0 8px 24px -8px rgba(10,10,11,0.08)",
        elevated: "0 4px 12px rgba(10,10,11,0.06), 0 24px 48px -16px rgba(10,10,11,0.12)",
        glow: "0 0 0 1px rgba(79,70,229,0.15), 0 8px 32px -8px rgba(79,70,229,0.25)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
