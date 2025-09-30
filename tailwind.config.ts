import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      spacing: {
        'dvh': 'var(--viewport-dynamic-height)',
        'dvw': 'var(--viewport-dynamic-width)',
        'svh': 'var(--viewport-small-height)',
        'svw': 'var(--viewport-small-width)',
        'lvh': 'var(--viewport-large-height)',
        'lvw': 'var(--viewport-large-width)',
        'dvh-50': 'calc(var(--viewport-dynamic-height) * 0.5)',
        'dvh-75': 'calc(var(--viewport-dynamic-height) * 0.75)',
        'dvh-90': 'calc(var(--viewport-dynamic-height) * 0.9)',
        'dvw-50': 'calc(var(--viewport-dynamic-width) * 0.5)',
        'dvw-75': 'calc(var(--viewport-dynamic-width) * 0.75)',
        'dvw-90': 'calc(var(--viewport-dynamic-width) * 0.9)',
      },
      height: {
        'dvh': 'var(--viewport-dynamic-height)',
        'svh': 'var(--viewport-small-height)',
        'lvh': 'var(--viewport-large-height)',
        'dvh-50': 'calc(var(--viewport-dynamic-height) * 0.5)',
        'dvh-75': 'calc(var(--viewport-dynamic-height) * 0.75)',
        'dvh-90': 'calc(var(--viewport-dynamic-height) * 0.9)',
        'safe-dvh': 'calc(var(--viewport-dynamic-height) - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
      },
      width: {
        'dvw': 'var(--viewport-dynamic-width)',
        'svw': 'var(--viewport-small-width)',
        'lvw': 'var(--viewport-large-width)',
        'dvw-50': 'calc(var(--viewport-dynamic-width) * 0.5)',
        'dvw-75': 'calc(var(--viewport-dynamic-width) * 0.75)',
        'dvw-90': 'calc(var(--viewport-dynamic-width) * 0.9)',
      },
      minHeight: {
        'dvh': 'var(--viewport-dynamic-height)',
        'svh': 'var(--viewport-small-height)',
        'lvh': 'var(--viewport-large-height)',
        'safe-dvh': 'calc(var(--viewport-dynamic-height) - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
      },
      maxHeight: {
        'dvh': 'var(--viewport-dynamic-height)',
        'svh': 'var(--viewport-small-height)',
        'lvh': 'var(--viewport-large-height)',
      },
      minWidth: {
        'dvw': 'var(--viewport-dynamic-width)',
        'svw': 'var(--viewport-small-width)',
        'lvw': 'var(--viewport-large-width)',
      },
      maxWidth: {
        'dvw': 'var(--viewport-dynamic-width)',
        'svw': 'var(--viewport-small-width)',
        'lvw': 'var(--viewport-large-width)',
      },
      aspectRatio: {
        'golden': '1.618 / 1',
        'photo': '4 / 3',
        'portrait': '3 / 4',
        'ultrawide': '21 / 9',
      },
      fontSize: {
        'fluid-sm': 'clamp(0.875rem, 2vw, 1rem)',
        'fluid-base': 'clamp(1rem, 2.5vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 3vw, 1.375rem)',
        'fluid-xl': 'clamp(1.25rem, 4vw, 1.75rem)',
        'fluid-2xl': 'clamp(1.5rem, 5vw, 2.25rem)',
        'fluid-3xl': 'clamp(1.875rem, 6vw, 3rem)',
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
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
        healthcare: {
          primary: "var(--healthcare-primary)",
          "primary-light": "var(--healthcare-primary-light)",
          "primary-dark": "var(--healthcare-primary-dark)",
          "primary-subtle": "var(--healthcare-primary-subtle)",
          secondary: "var(--healthcare-secondary)",
          "secondary-light": "var(--healthcare-secondary-light)",
          "secondary-dark": "var(--healthcare-secondary-dark)",
          accent: "var(--healthcare-accent)",
          "accent-light": "var(--healthcare-accent-light)",
          "accent-dark": "var(--healthcare-accent-dark)",
          success: "var(--healthcare-success)",
          "success-light": "var(--healthcare-success-light)",
          warning: "var(--healthcare-warning)",
          error: "var(--healthcare-error)",
          trust: "var(--healthcare-trust)",
        },
        "healthcare-neutral": {
          50: "var(--healthcare-neutral-50)",
          100: "var(--healthcare-neutral-100)",
          200: "var(--healthcare-neutral-200)",
          300: "var(--healthcare-neutral-300)",
          400: "var(--healthcare-neutral-400)",
          500: "var(--healthcare-neutral-500)",
          600: "var(--healthcare-neutral-600)",
          700: "var(--healthcare-neutral-700)",
          800: "var(--healthcare-neutral-800)",
          900: "var(--healthcare-neutral-900)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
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
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
