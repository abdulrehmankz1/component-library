import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--color-background) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        accentDeep: "rgb(var(--color-accent-deep) / <alpha-value>)",
        rule: "rgb(var(--color-rule) / <alpha-value>)",
        urgent: "rgb(var(--color-accent) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        editorial: ["var(--font-dm-serif)", "serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
        label: ["var(--font-barlow)", "sans-serif"],
        grotesk: ["var(--font-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        brutal: "-0.02em",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
