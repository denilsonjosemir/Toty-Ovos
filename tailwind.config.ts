import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Toty Ovos brand primitives ──────────────────────────
        yolk: {
          DEFAULT: "#F5B83D",
          dark: "#D99D20",
          light: "#FBE6A9",
        },
        cream: {
          DEFAULT: "#FAF6EC",
          dark: "#F0EAD6",
        },
        offwhite: "#FFFDF7",
        charcoal: {
          DEFAULT: "#2A1F18",
          deep: "#1E1610", // footer background
        },
        terra: {
          DEFAULT: "#B8542A",
          dark: "#9B431F",
          light: "#F0D0BF",
        },
        olive: {
          DEFAULT: "#6B7A3F",
          dark: "#556130",
          light: "#D4DBBA",
        },
        danger: {
          DEFAULT: "#C73E1D",
          dark: "#A02E12",
          light: "#F5C8B8",
        },
        caution: {
          DEFAULT: "#D99D20",
          dark: "#A87A10",
          darker: "#7A5808",
          light: "#FBE6A9",
        },
        whatsapp: "#25D366",

        // ── shadcn/ui semantic tokens (driven by CSS vars) ───────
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
      },
      fontFamily: {
        // wired to next/font CSS variables (see app/layout.tsx)
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        condensed: ["var(--font-barlow)", "var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        // matches design system type scale
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.5" }],
        base: ["1rem", { lineHeight: "1.65" }],
        md: ["1.125rem", { lineHeight: "1.65" }],
        lg: ["1.25rem", { lineHeight: "1.5" }],
        xl: ["1.5rem", { lineHeight: "1.3" }],
        "2xl": ["1.875rem", { lineHeight: "1.3" }],
        "3xl": ["2.25rem", { lineHeight: "1.3" }],
        "4xl": ["3rem", { lineHeight: "1.15" }],
        "5xl": ["3.75rem", { lineHeight: "1.1" }],
        "6xl": ["4.5rem", { lineHeight: "1.1" }],
      },
      letterSpacing: {
        tightest: "-0.03em",
        snug: "-0.02em",
        wide: "0.04em",
        wider: "0.08em",
        widest: "0.15em",
      },
      spacing: {
        // 8px base grid (additive to Tailwind defaults)
        "18": "4.5rem", // 72px — nav height
        "30": "7.5rem", // 120px
      },
      maxWidth: {
        content: "1100px",
        site: "1280px",
      },
      borderRadius: {
        sm: "6px", // badges, chips
        md: "8px", // cards, inputs, modals
        btn: "10px", // buttons — never pill
        lg: "12px", // large containers
        xl: "16px", // hero panels
      },
      boxShadow: {
        card: "0 2px 12px rgba(42,31,24,0.08)",
        "card-hover": "0 6px 24px rgba(42,31,24,0.14)",
        modal: "0 16px 48px rgba(42,31,24,0.22)",
        nav: "0 2px 16px rgba(42,31,24,0.10)",
        "nav-scrolled": "0 2px 20px rgba(42,31,24,0.12)",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
        slow: "350ms",
        enter: "500ms",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 500ms cubic-bezier(0.25,0.1,0.25,1) both",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
