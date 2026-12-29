import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "!./src/components/ui/**"],
  theme: {
    extend: {
      colors: {
        "background": "oklch(var(--background-ch) / <alpha-value>)",
        "foreground": "oklch(var(--foreground-ch) / <alpha-value>)",
        "primary": "oklch(var(--primary-ch) / <alpha-value>)",
        "primary-foreground": "oklch(var(--primary-foreground-ch) / <alpha-value>)",
        "secondary": "oklch(var(--secondary-ch) / <alpha-value>)",
        "muted-foreground": "oklch(var(--muted-foreground-ch) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
} satisfies Config;
