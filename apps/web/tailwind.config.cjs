// tailwind.config.js or .cjs / .mjs
export default {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary:   "rgb(var(--color-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        tertiary:  "rgb(var(--color-tertiary) / <alpha-value>)",
        bg:        "rgb(var(--color-bg) / <alpha-value>)",
        fg:        "rgb(var(--color-fg) / <alpha-value>)",
      },
    },
  },
  // if you're using class-based dark mode:
  darkMode: ["class", '[data-theme="dark"]'],
};
