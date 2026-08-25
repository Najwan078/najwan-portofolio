import type { Config } from "tailwindcss";

/**
 * Color System — "Midnight Artisan"
 * ──────────────────────────────────────────────────────────────────
 * Base   : Midnight Slate  #080D18  — deep blue-black (digital native)
 * Accent : Burnished Amber #C8881E  — handcraft precision (from UI UX Pro Max luxury palette)
 * Support: Cobalt Depth    #2D4FA0  — structured thinking / blueprint blue
 *
 * Ink scale: midnight slate family (blue undertone, not neutral grey)
 * Gold scale: renamed but kept as "gold" in class names for compatibility
 * Violet scale: replaced with cobalt depth family
 */

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#080D18",  // Midnight Slate base      (was #08080D)
          900: "#0C1220",  // deep midnight            (was #0C0C14)
          800: "#121A2E",  // card/glass base          (was #12121C)
          700: "#1A243E",  // elevated surface         (was #1A1A28)
          600: "#243050",  // muted border             (was #26263A)
        },
        gold: {
          // Burnished Amber — handcraft precision, from luxury portfolio palette
          400: "#DFA040",  // light amber highlight    (was #E8C989)
          500: "#C8881E",  // base accent              (was #D4AF7A)
          600: "#A0680E",  // deep amber               (was #B8925A)
        },
        violet: {
          // Cobalt Depth — blueprint thinking, midnight blue mature
          400: "#6080D0",  // light cobalt             (was #9C90F5)
          500: "#3D62B8",  // mid cobalt               (was #7C6FF0)
          600: "#2D4FA0",  // base support             (was #6355D6)
        },
        mist: {
          // Text scale — neutral, stays compatible
          400: "#9A9AB0",
          300: "#B8B8CC",
          100: "#EDEDF4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body:    ["var(--font-body)"],
        mono:    ["var(--font-mono)"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(8,13,24,1)), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 48px)",
      },
      boxShadow: {
        // Amber glow + Cobalt depth shadow
        glow: "0 0 0 1px rgba(200,136,30,0.15), 0 8px 40px -8px rgba(61,98,184,0.28)",
      },
      keyframes: {
        driftCloud: {
          "0%, 100%": { transform: "translateX(0px)" },
          "50%":       { transform: "translateX(24px)" },
        },
        flyBird: {
          "0%":   { transform: "translateX(-8vw)" },
          "100%": { transform: "translateX(108vw)" },
        },
        wingFlap: {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%":       { transform: "scaleY(0.35)" },
        },
      },
      animation: {
        "drift-cloud": "driftCloud 9s ease-in-out infinite",
        "fly-bird":    "flyBird linear infinite",
        "wing-flap":   "wingFlap 0.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;