import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/resources/index.html", "./client/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        panel: "#111113",
        slot: "#161618",
        line: "#242427",
        edge: "#38383D",
        field: "#57575E",
        bone: "#F5F3EF",
        soft: "#CFCDC8",
        muted: "#A3A19C",
        sun: "#FFB86B",
        flare: "#FF6A3D",
        rose: "#FF6F91",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
} satisfies Config;
