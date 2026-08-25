"use client";

/**
 * FloatingParticles — Ambient Section Backgrounds
 * ──────────────────────────────────────────────────────────────────
 * Color System: Midnight Artisan
 *   Base   : #080D18  Midnight Slate   rgb(8,13,24)
 *   Accent : #C8881E  Burnished Amber  rgb(200,136,30)
 *   Support: #2D4FA0  Cobalt Depth     rgb(45,79,160)
 *
 * Each section variant matches the proportion table from design plan:
 *   about      → cobalt-leaning   (72% base, 6% amber,  22% cobalt)
 *   projects   → amber-dominant   (70% base, 25% amber,  5% cobalt)
 *   skills     → cobalt-dominant  (67% base, 4% amber,  29% cobalt)
 *   services   → amber-leaning    (73% base, 22% amber,  5% cobalt)
 *   casestudies→ cobalt-leaning   (71% base, 5% amber,  24% cobalt)
 *   contact    → amber-dominant   (74% base, 21% amber,  5% cobalt)
 *
 * Implementation: CSS radial-gradient + filter:blur — zero canvas overhead.
 * Blob opacity calibrated to produce correct visual weight proportions.
 */

type Variant = "about" | "projects" | "skills" | "services" | "casestudies" | "contact";

interface BlobStyle {
  position: "absolute";
  top?: string; right?: string; bottom?: string; left?: string;
  width: string;
  aspectRatio: string;
  background: string;
  filter: string;
  animation: string;
  borderRadius: string;
  pointerEvents: "none";
}

/** Amber rgba helpers */
const amber = (a: number) => `rgba(200,136,30,${a})`;
const amberL = (a: number) => `rgba(223,160,64,${a})`;

/** Cobalt rgba helpers */
const cobalt = (a: number) => `rgba(45,79,160,${a})`;
const cobaltL = (a: number) => `rgba(61,98,184,${a})`;

function makeBlob(
  placement: { top?: string; right?: string; bottom?: string; left?: string },
  width: string,
  color: string,
  blur: string,
  animation: "blob-drift-a" | "blob-drift-b" | "blob-drift-c",
  duration: string
): BlobStyle {
  return {
    position: "absolute",
    ...placement,
    width,
    aspectRatio: "1",
    background: `radial-gradient(ellipse, ${color} 0%, transparent 70%)`,
    filter: `blur(${blur})`,
    animation: `${animation} ${duration} ease-in-out infinite`,
    borderRadius: "50%",
    pointerEvents: "none",
  };
}

const VARIANT_BLOBS: Record<Variant, BlobStyle[]> = {
  /**
   * About — cobalt-leaning (6% amber, 22% cobalt)
   * Blueprint mood: how I think, my background story
   */
  about: [
    makeBlob({ top: "-12%", right: "-6%"  }, "50%", cobalt(0.13),  "60px", "blob-drift-a", "20s"),
    makeBlob({ bottom: "-14%", left: "-8%" }, "52%", cobalt(0.09),  "64px", "blob-drift-b", "24s"),
    makeBlob({ top: "30%", left: "40%"     }, "30%", amber(0.06),   "48px", "blob-drift-c", "28s"),
  ],

  /**
   * Projects — amber-dominant (25% amber, 5% cobalt)
   * Spotlight mode: work on display, results matter
   */
  projects: [
    makeBlob({ top: "-10%", right: "-4%"   }, "52%", amber(0.14),  "52px", "blob-drift-a", "18s"),
    makeBlob({ bottom: "-12%", left: "-6%" }, "44%", amberL(0.10), "56px", "blob-drift-b", "22s"),
    makeBlob({ top: "25%", left: "35%"     }, "28%", cobalt(0.05), "44px", "blob-drift-c", "30s"),
  ],

  /**
   * Skills — cobalt-dominant (4% amber, 29% cobalt)
   * Deepest technical section — strongest cobalt presence
   */
  skills: [
    makeBlob({ top: "-14%", right: "-8%"   }, "56%", cobalt(0.16),  "68px", "blob-drift-a", "22s"),
    makeBlob({ bottom: "-16%", left: "-10%"}, "54%", cobaltL(0.12), "72px", "blob-drift-b", "26s"),
    makeBlob({ top: "35%", right: "20%"    }, "32%", cobalt(0.08),  "52px", "blob-drift-c", "18s"),
    makeBlob({ top: "10%", left: "20%"     }, "24%", amber(0.04),   "40px", "blob-drift-a", "32s"),
  ],

  /**
   * Services — amber-leaning (22% amber, 5% cobalt)
   * Commercial zone: freelancer "shop", hire CTA
   */
  services: [
    makeBlob({ top: "-10%", right: "-5%"   }, "48%", amber(0.13),  "52px", "blob-drift-b", "20s"),
    makeBlob({ bottom: "-12%", left: "-6%" }, "42%", amberL(0.09), "48px", "blob-drift-a", "24s"),
    makeBlob({ top: "40%", left: "38%"     }, "26%", cobalt(0.05), "44px", "blob-drift-c", "28s"),
  ],

  /**
   * CaseStudies — cobalt-leaning (5% amber, 24% cobalt)
   * Analytical mood: problem→solution→outcome narrative
   */
  casestudies: [
    makeBlob({ top: "-10%", left: "-6%"    }, "50%", cobalt(0.13),  "62px", "blob-drift-c", "21s"),
    makeBlob({ bottom: "-14%", right: "-8%"}, "48%", cobaltL(0.09), "58px", "blob-drift-a", "25s"),
    makeBlob({ top: "30%", right: "30%"    }, "28%", amber(0.05),   "44px", "blob-drift-b", "29s"),
  ],

  /**
   * Contact — amber-dominant (21% amber, 5% cobalt)
   * Closing warmth: invitation to connect
   */
  contact: [
    makeBlob({ top: "-12%", right: "-5%"   }, "50%", amber(0.14),  "56px", "blob-drift-a", "19s"),
    makeBlob({ bottom: "-14%", left: "-7%" }, "46%", amberL(0.10), "52px", "blob-drift-b", "23s"),
    makeBlob({ top: "35%", left: "36%"     }, "30%", cobalt(0.05), "44px", "blob-drift-c", "27s"),
  ],
};

export default function FloatingParticles({ variant = "about" }: { variant?: Variant }) {
  const blobs = VARIANT_BLOBS[variant];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {blobs.map((style, i) => (
        <div key={i} style={style} />
      ))}
    </div>
  );
}
