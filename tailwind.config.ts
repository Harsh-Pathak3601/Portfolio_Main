import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        ivory: "#F4EEE5",
        champagne: "#E6D5BE",
        espresso: "#352A28",
        burgundy: "#702C43",
        rose: "#C58F91",
        clay: "#B8755A",

        border: "rgba(53, 42, 40, 0.18)",
        input: "rgba(53, 42, 40, 0.25)",
        ring: "#702C43",
        background: "#F4EEE5",
        foreground: "#352A28",
        primary: {
          DEFAULT: "#702C43",
          foreground: "#F4EEE5",
        },
        secondary: {
          DEFAULT: "#E6D5BE",
          foreground: "#352A28",
        },
        muted: {
          DEFAULT: "#E6D5BE",
          foreground: "#B8755A",
        },
        accent: {
          DEFAULT: "#C58F91",
          foreground: "#352A28",
        },
        card: {
          DEFAULT: "#F4EEE5",
          foreground: "#352A28",
        },
      },
      fontFamily: {
        serif: ["Georgia", '"Times New Roman"', "serif"],
        display: ["Georgia", '"Times New Roman"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
        dancing: ['"Dancing Script"', "cursive"],
        kaushan: ['"Kaushan Script"', "cursive"],
        gloria: ['"Gloria Hallelujah"', "cursive"],
        satisfy: ['"Satisfy"', "cursive"],
      },
      boxShadow: {
        print: "6px 6px 0px 0px #702C43",
        "print-sm": "4px 4px 0px 0px #702C43",
        "print-espresso": "6px 6px 0px 0px #352A28",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
