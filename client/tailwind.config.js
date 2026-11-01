import colors from "./theme/colors.js";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Semantic names — components should use these, not raw palettes.
        brand: {
          DEFAULT: colors.blue[500],
          light: colors.blue[400],
          dark: colors.blue[600],
          soft: colors.blue[900],
        },
        gold: {
          DEFAULT: colors.gold[500],
          light: colors.gold[400],
          soft: colors.gold[300],
          // Used as text on light backgrounds. The palette's own 600 (#c98f00) reads at
          // only 2.8:1 on white; this deeper shade reaches 4.9:1 and still looks golden.
          dark: "#9a6700",
        },
        live: {
          DEFAULT: colors.red[500],
          light: colors.red[400],
          dark: colors.red[600],
        },
        win: colors.green[500],
        // Surface tokens driven by CSS variables so light/dark theme is one switch.
        surface: {
          base: "rgb(var(--surface-base) / <alpha-value>)",
          raised: "rgb(var(--surface-raised) / <alpha-value>)",
          sunken: "rgb(var(--surface-sunken) / <alpha-value>)",
          border: "rgb(var(--surface-border) / <alpha-value>)",
        },
        content: {
          primary: "rgb(var(--content-primary) / <alpha-value>)",
          secondary: "rgb(var(--content-secondary) / <alpha-value>)",
          muted: "rgb(var(--content-muted) / <alpha-value>)",
          inverse: "rgb(var(--content-inverse) / <alpha-value>)",
        },
        // Raw palettes still available for one-off needs.
        navy: colors.navy,
        crest: colors.blue,
        danger: colors.red,
        neutral: colors.slate,
      },
      fontFamily: {
        // Bangla body text; Latin falls through to Inter.
        sans: ['"Noto Sans Bengali"', "Inter", "system-ui", "sans-serif"],
        // Latin headings use Inter; Bangla headings fall through to Anek Bangla.
        display: ["Inter", '"Anek Bangla"', '"Noto Sans Bengali"', "system-ui", "sans-serif"],
        numeric: ["Inter", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        card: "0.875rem",
        pill: "9999px",
      },
      boxShadow: {
        card: "inset 0 1px 0 rgb(255 255 255 / 0.05), 0 1px 2px rgb(0 0 0 / 0.06), 0 12px 32px -16px rgb(0 0 0 / 0.35)",
        raised:
          "0 4px 12px rgb(0 0 0 / 0.10), 0 20px 40px -20px rgb(0 0 0 / 0.35)",
        gold: "0 0 0 1px rgb(245 180 0 / 0.35), 0 8px 30px -12px rgb(245 180 0 / 0.45)",
        "glow-brand": "0 0 0 1px rgb(30 111 217 / 0.35), 0 10px 36px -10px rgb(30 111 217 / 0.55)",
        "glow-live": "0 0 0 1px rgb(230 57 70 / 0.45), 0 12px 44px -12px rgb(230 57 70 / 0.55)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      maxWidth: {
        content: "80rem",
        prose: "44rem",
      },
      backgroundImage: {
        "gold-sheen": "linear-gradient(135deg, #ffe082 0%, #f5b400 45%, #c98f00 100%)",
        "brand-sheen": "linear-gradient(135deg, #4a92ea 0%, #1e6fd9 50%, #10448c 100%)",
        "hairline-gold":
          "linear-gradient(90deg, transparent, rgb(245 180 0 / 0.55), transparent)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "pulse-live": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-live": "pulse-live 1.6s ease-in-out infinite",
        "slide-up": "slide-up 0.35s ease-out both",
        ticker: "ticker 30s linear infinite",
        float: "float 6s ease-in-out infinite",
        "fade-in": "fade-in 0.5s ease-out both",
      },
      // A live cricket card is information-dense; the default container is too wide.
      screens: {
        "3xl": "1920px",
      },
    },
  },
  plugins: [],
};
