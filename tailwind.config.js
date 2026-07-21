/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12211E",
          50: "#F2F5F4",
          100: "#DDE4E2",
          200: "#B4C1BD",
          400: "#5B6764",
          600: "#33413E",
          800: "#1A2A26",
          900: "#12211E",
          950: "#0B1512",
        },
        pine: {
          50: "#E4F2EE",
          100: "#C7E5DD",
          200: "#96CCBC",
          300: "#5FAF98",
          400: "#2E8E74",
          500: "#0F6B5C",
          600: "#0C5A4D",
          700: "#0A4A40",
          800: "#083A33",
          900: "#062B26",
        },
        coral: {
          50: "#FCEAEA",
          100: "#F8CDCD",
          400: "#E17272",
          500: "#D64545",
          600: "#B93737",
          700: "#8F2A2A",
        },
        amber: {
          50: "#FDF3E7",
          100: "#F8DFB8",
          400: "#D08A2C",
          500: "#B45309",
          600: "#8F4207",
        },
        canvas: "#F6F7F6",
      },
      fontFamily: {
        display: ["Sora", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18, 33, 30, 0.04), 0 1px 3px rgba(18, 33, 30, 0.06)",
        popover: "0 4px 6px -1px rgba(18, 33, 30, 0.08), 0 8px 24px -4px rgba(18, 33, 30, 0.10)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.8)", opacity: "0" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        pulseRing: "pulseRing 1.8s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
