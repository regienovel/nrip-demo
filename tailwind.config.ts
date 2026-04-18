import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Brand — Ghana flag colours, refined for professional use
        brand: {
          primary: "#0A6E4E",       // Deep forest green
          "primary-600": "#0B8159",
          "primary-700": "#085C41",
          "primary-800": "#064A34",
          secondary: "#B8860B",      // Muted gold
          "secondary-600": "#CC9E15",
          accent: "#8B1A1A",         // Deep ochre red
        },
        // Neutrals (Stone scale, closely matched to spec)
        ink: {
          50: "#FAFAF9",
          100: "#F5F5F4",
          200: "#E7E5E4",
          300: "#D6D3D1",
          400: "#A8A29E",
          500: "#78716C",
          600: "#57534E",
          700: "#44403C",
          800: "#292524",
          900: "#1C1917",
          950: "#0C0A09",
        },
        // Status palette
        success: { DEFAULT: "#166534", bg: "#F0FDF4" },
        warning: { DEFAULT: "#B45309", bg: "#FFFBEB" },
        danger: { DEFAULT: "#991B1B", bg: "#FEF2F2" },
        info: { DEFAULT: "#075985", bg: "#F0F9FF" },
        // Visualisation
        viz: {
          1: "#0A6E4E",
          2: "#B8860B",
          3: "#075985",
          4: "#7C2D12",
          5: "#6B21A8",
          6: "#115E59",
          7: "#991B1B",
          8: "#52525B",
        },
      },
      fontFamily: {
        sans: ['Inter', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ['"Plus Jakarta Sans"', 'Inter', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      boxShadow: {
        "subtle": "0 1px 2px 0 rgb(0 0 0 / 0.04)",
        "card": "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        "raised": "0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.04)",
      },
      borderRadius: {
        xs: "2px",
        sm: "4px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "fade-in": "fade-in 300ms ease-out",
        "slide-up": "slide-up 280ms ease-out",
        "pulse-dot": "pulse-dot 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
