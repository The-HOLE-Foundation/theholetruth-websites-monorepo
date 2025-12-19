import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      fontFamily: {
        rethink: ["Rethink Sans", "system-ui", "-apple-system", "sans-serif"],
        hedvig: ["Hedvig Letters Serif", "Georgia", "serif"],
        kepler: ["KeplerStd", "Georgia", "serif"],
        jetbrains: ["JetBrains Mono", "'JetBrains Mono'", "Courier New", "monospace"],
        agency: ["AgencyFB", "Agdasima, Arial Black", "Impact", "sans-serif"],
        mono: ["Typewriter 1950 Tech Mono", "'JetBrains Mono', Courier New", "monospace"],
        // Aliases for Tailgrids component compatibility and legacy support
        muller: ["Rethink Sans", "system-ui", "-apple-system", "sans-serif"],
        martianmono: ["JetBrains Mono", "'JetBrains Mono'", "Courier New", "monospace"], // Legacy alias, now uses JetBrains Mono
      },
      fontSize: {
        display: ["96px", { lineHeight: "120px", letterSpacing: "-2%" }],
        h1: ["60px", { lineHeight: "72px", letterSpacing: "-2%" }],
        h2: ["48px", { lineHeight: "60px", letterSpacing: "-2%" }],
        h3: ["36px", { lineHeight: "44px", letterSpacing: "-2%" }],
        h4: ["30px", { lineHeight: "38px" }],
        h5: ["24px", { lineHeight: "32px" }],
        h6: ["20px", { lineHeight: "28px" }],
        "text-lg-custom": ["18px", { lineHeight: "28px" }],
        "text-md-custom": ["16px", { lineHeight: "24px" }],
        "text-sm-custom": ["14px", { lineHeight: "22px" }],
        "text-xs-custom": ["12px", { lineHeight: "20px" }],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // HOLE Foundation Brand Colors (Real Truth 1.03)
        democracy: {
          DEFAULT: "#1e3a8a",
          50: "#f9f9ff",
          100: "#d4d6ff",
          200: "#bbbfff",
          300: "#a3a9ff",
          400: "#8c94ee",
          500: "#757fd8",
          600: "#5f6bc1",
          700: "#4a58a9",
          800: "#364590",
          900: "#243474",
          950: "#152457",
        },
        surface: {
          DEFAULT: "#172144",
          50: "#fbfdff",
          100: "#d8daff",
          200: "#c1c3ed",
          300: "#aaaed9",
          400: "#9498c4",
          500: "#7f83ae",
          600: "#6b6f99",
          700: "#575c83",
          800: "#44496d",
          900: "#323756",
          950: "#22263f", // Dark theme background for theholetruth.org
        },
        transparency: {
          DEFAULT: "#6f9200",
          500: "#6f9200",
          600: "#597d00",
        },
        ai: {
          DEFAULT: "#f04d10",
          500: "#f04d10",
          400: "#ff652a",
        },
        brand: {
          // Legacy support (for gradual migration)
          martinique: "#3A3B47",
          navy: "#1F2849",
          orange: "#F45F00",
          azure: "#0EA5E9",
          // Dark theme colors
          dark: "#18181B",
          "dark-2": "#27272A",
          "dark-3": "#3F3F46",
          "dark-6": "#71717A",
          // Gray scale for text
          gray: {
            DEFAULT: "#E5E5E5",
            50: "#FAFAFA",
            100: "#F5F5F5",
            200: "#E5E5E5",
            300: "#D4D4D4",
            400: "#A3A3A3",
            500: "#737373",
            600: "#525252",
            700: "#404040",
            800: "#262626",
            900: "#171717",
          },
          stroke: "#3F3F46",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
