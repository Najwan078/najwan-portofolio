"use client";

/**
 * ParticleBackground3D — React Three Fiber ambient particle system
 * ──────────────────────────────────────────────────────────────────
 * Architecture (r3f-fundamentals skill):
 *   - THREE.Points + BufferGeometry = single draw call for ALL particles
 *   - Float32Array positions mutated in useFrame (no React re-renders)
 *   - GSAP ticker drives smooth, deterministic motion (not random chaos)
 *   - raycast={null} on all 3D objects (background, no interaction needed)
 *
 * Color System: Midnight Artisan
 *   Base   : #080D18  Midnight Slate
 *   Accent : #C8881E  Burnished Amber  rgb(200,136,30)
 *   Support: #2D4FA0  Cobalt Depth     rgb(45,79,160)
 *
 * Section variants mirror FloatingParticles proportion table:
 *   about/casestudies/skills → cobalt-leaning
 *   projects/services/contact/hero → amber-dominant
 *
 * ── Tuning guide (see bottom of file) ──────────────────────────────
 */

import { useRef, useMemo, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";

// ── Types ───────────────────────────────────────────────────────────

export type ParticleVariant =
  | "hero"
  | "about"
  | "projects"
  | "skills"
  | "services"
  | "casestudies"
  | "contact";

interface ParticleConfig {
  /** Total particle count. Reduce for low-end devices. Default: 120 */
  count: number;
  /** Spread radius of particle field in world units. Default: 6 */
  spread: number;
  /** Depth spread (z-axis). Default: 4 */
  depth: number;
  /** Base rotation speed (radians/sec). Default: 0.04 */
  rotationSpeed: number;
  /** Individual float amplitude. Default: 0.15 */
  floatAmplitude: number;
  /** Individual float speed multiplier. Default: 0.3 */
  floatSpeed: number;
  /** Particle size in world units. Default: 0.018 */
  size: number;
  /** Color array [R,G,B] 0–1 for each particle group */
  amberWeight: number; // 0–1 proportion of amber particles
}

// ── Per-section colour + config ─────────────────────────────────────

const AMBER: THREE.Color  = new THREE.Color(200 / 255, 136 / 255, 30 / 255);   // #C8881E
const AMBER_L: THREE.Color = new THREE.Color(223 / 255, 160 / 255, 64 / 255);  // #DFA040
const COBALT: THREE.Color  = new THREE.Color(45 / 255,  79 / 255, 160 / 255);  // #2D4FA0
const COBALT_L: THREE.Color = new THREE.Color(61 / 255, 98 / 255, 184 / 255);  // #3D62B8

const VARIANT_CONFIG: Record<ParticleVariant, ParticleConfig> = {
  /**
   * ── HERO: 80% amber, 17% cobalt, 3% base ──────────────────────
   * Large field, more particles (hero is biggest visual area)
   */
  hero: {
    count: 140, spread: 7, depth: 5,
    rotationSpeed: 0.035, floatAmplitude: 0.18, floatSpeed: 0.28,
    size: 0.020, amberWeight: 0.80,
  },
  /**
   * ── ABOUT: 6% amber, 22% cobalt ───────────────────────────────
   * Blueprint mood — cobalt dominant
   */
  about: {
    count: 100, spread: 6, depth: 4,
    rotationSpeed: 0.030, floatAmplitude: 0.14, floatSpeed: 0.25,
    size: 0.016, amberWeight: 0.22,
  },
  /**
   * ── PROJECTS: 25% amber, 5% cobalt ───────────────────────────
   * Work on display — amber spotlight
   */
  projects: {
    count: 110, spread: 6, depth: 4,
    rotationSpeed: 0.038, floatAmplitude: 0.16, floatSpeed: 0.30,
    size: 0.018, amberWeight: 0.80,
  },
  /**
   * ── SKILLS: 4% amber, 29% cobalt ─────────────────────────────
   * Deepest technical section — strongest cobalt
   */
  skills: {
    count: 105, spread: 6, depth: 4.5,
    rotationSpeed: 0.025, floatAmplitude: 0.12, floatSpeed: 0.22,
    size: 0.015, amberWeight: 0.14,
  },
  /**
   * ── SERVICES: 22% amber, 5% cobalt ───────────────────────────
   * Freelancer "shop" — amber CTA energy
   */
  services: {
    count: 100, spread: 5.5, depth: 3.5,
    rotationSpeed: 0.040, floatAmplitude: 0.15, floatSpeed: 0.28,
    size: 0.017, amberWeight: 0.78,
  },
  /**
   * ── CASESTUDIES: 5% amber, 24% cobalt ────────────────────────
   * Analytical, process-heavy — cobalt leaning
   */
  casestudies: {
    count: 100, spread: 5.5, depth: 4,
    rotationSpeed: 0.028, floatAmplitude: 0.13, floatSpeed: 0.24,
    size: 0.016, amberWeight: 0.18,
  },
  /**
   * ── CONTACT: 21% amber, 5% cobalt ────────────────────────────
   * Warm closing invitation — amber warmth
   */
  contact: {
    count: 100, spread: 6, depth: 4,
    rotationSpeed: 0.036, floatAmplitude: 0.16, floatSpeed: 0.27,
    size: 0.018, amberWeight: 0.78,
  },
};

// ── Particle Scene (inside Canvas) ──────────────────────────────────

function ParticleField({ config, reducedMotion }: {
  config: ParticleConfig;
  reducedMotion: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef  = useRef<THREE.Group>(null);

  /**
   * Build BufferGeometry once.
   * Using useMemo to avoid recreating Float32Arrays every render.
   * r3f-fundamentals: "Use useMemo for static values"
   */
  const { positions, colors, phases } = useMemo(() => {
    const { count, spread, depth, amberWeight } = config;

    const positions = new Float32Array(count * 3);
    const colors    = new Float32Array(count * 3);
    const phases    = new Float32Array(count); // per-particle float phase offset

    for (let i = 0; i < count; i++) {
      // Distribute in sphere-ish volume
      const r   = Math.random() * spread;
      const phi = Math.random() * Math.PI * 2;
      const cos = (Math.random() - 0.5) * 2;
      const sin = Math.sqrt(1 - cos * cos);

      positions[i * 3]     = sin * Math.cos(phi) * r;
      positions[i * 3 + 1] = cos * (spread * 0.6);
      positions[i * 3 + 2] = sin * Math.sin(phi) * (depth / 2);

      // Colour selection based on amberWeight proportion
      const rand = Math.random();
      let col: THREE.Color;
      if (rand < amberWeight * 0.6) {
        col = AMBER;
      } else if (rand < amberWeight) {
        col = AMBER_L;
      } else if (rand < amberWeight + (1 - amberWeight) * 0.6) {
        col = COBALT;
      } else {
        col = COBALT_L;
      }

      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, colors, phases };
  }, [config]);

  // Store base positions for floating animation
  const basePositions = useMemo(() => Float32Array.from(positions), [positions]);

  // GSAP timeline for group slow rotation
  const rotationRef = useRef({ y: 0, x: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const { rotationSpeed } = config;

    const tl = gsap.timeline({ repeat: -1 });
    // Slow Y rotation — full loop in ~180s / rotationSpeed factor
    tl.to(rotationRef.current, {
      y: Math.PI * 2,
      duration: (Math.PI * 2) / rotationSpeed,
      ease: "none",
    });

    // Subtle X tilt oscillation — breathing quality
    gsap.to(rotationRef.current, {
      x: 0.18,
      duration: 22,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    return () => {
      tl.kill();
      gsap.killTweensOf(rotationRef.current);
    };
  }, [config, reducedMotion]);

  /**
   * useFrame: mutate positions directly — NO React state updates.
   * r3f-fundamentals: "BAD: Creates new object every render. GOOD: Mutate existing position"
   */
  useFrame(({ clock }) => {
    if (!pointsRef.current || !groupRef.current) return;

    // Apply GSAP-driven group rotation
    if (!reducedMotion) {
      groupRef.current.rotation.y = rotationRef.current.y;
      groupRef.current.rotation.x = rotationRef.current.x;
    }

    // Per-particle floating (sine wave based on clock + unique phase)
    // Skip if reducedMotion
    if (!reducedMotion) {
      const t   = clock.elapsedTime;
      const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const { floatAmplitude, floatSpeed } = config;

      for (let i = 0; i < config.count; i++) {
        const p = phases[i];
        // Float Y axis
        pos[i * 3 + 1] = basePositions[i * 3 + 1] +
          Math.sin(t * floatSpeed + p) * floatAmplitude;
        // Subtle X drift
        pos[i * 3] = basePositions[i * 3] +
          Math.cos(t * floatSpeed * 0.7 + p) * (floatAmplitude * 0.4);
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} raycast={() => null}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={config.count}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={colors}
            count={config.count}
            itemSize={3}
          />
        </bufferGeometry>
        {/* vertexColors reads per-particle colour from bufferAttribute above */}
        <pointsMaterial
          vertexColors
          size={config.size}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

// ── WebGL Support Detector ───────────────────────────────────────────

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

// ── Static Fallback (prefers-reduced-motion OR no WebGL) ─────────────

function StaticFallback({ config }: { config: ParticleConfig }) {
  /**
   * CSS-only version: 3 blobs, no animation.
   * Maintains the colour proportion of the section without any motion.
   */
  const amberOpacity  = 0.07 + config.amberWeight * 0.06;
  const cobaltOpacity = 0.07 + (1 - config.amberWeight) * 0.06;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div style={{
        position: "absolute", top: "-10%", right: "-5%",
        width: "45%", aspectRatio: "1",
        background: `radial-gradient(ellipse, rgba(200,136,30,${amberOpacity}) 0%, transparent 70%)`,
        filter: "blur(50px)", borderRadius: "50%",
      }} />
      <div style={{
        position: "absolute", bottom: "-15%", left: "-8%",
        width: "48%", aspectRatio: "1",
        background: `radial-gradient(ellipse, rgba(45,79,160,${cobaltOpacity}) 0%, transparent 70%)`,
        filter: "blur(58px)", borderRadius: "50%",
      }} />
    </div>
  );
}

// ── Main Export ──────────────────────────────────────────────────────

export default function ParticleBackground3D({
  variant = "about",
}: {
  variant?: ParticleVariant;
}) {
  const config = VARIANT_CONFIG[variant];

  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion]   = useState(false);

  useEffect(() => {
    // WebGL detection
    setWebGLSupported(detectWebGL());

    // prefers-reduced-motion check
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Still detecting
  if (webGLSupported === null) return null;

  // Graceful degradation: no WebGL → CSS blobs
  if (!webGLSupported) return <StaticFallback config={config} />;

  // prefers-reduced-motion → static 3D scene (no animation, particles visible)
  // We keep WebGL canvas but disable all animation in ParticleField

  return (
    <div
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
      style={{ zIndex: 0 }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60, near: 0.1, far: 50 }}
        gl={{
          antialias: false,        // OFF for background: saves GPU on low-end
          alpha: true,             // Transparent canvas background
          powerPreference: "low-power",  // Background → prefer battery over perf
        }}
        dpr={[1, 1.5]}             // Cap pixel ratio at 1.5 for performance
        frameloop="always"
        style={{ background: "transparent" }}
      >
        {/* No lights needed — pointsMaterial with vertexColors is unlit */}
        <Suspense fallback={null}>
          <ParticleField config={config} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}

/**
 * ── HOW TO TUNE ────────────────────────────────────────────────────
 *
 * All tuning is done in VARIANT_CONFIG above. Find the variant (e.g. "hero")
 * and adjust:
 *
 * PARTICLE COUNT
 *   count: 140  →  120 (fewer, faster on low-end)
 *                   200 (denser, heavier GPU)
 *
 * ROTATION SPEED
 *   rotationSpeed: 0.035  →  0.020 (slower, calmer)
 *                              0.060 (faster, more dynamic)
 *   Note: GSAP full-loop duration = (2π / rotationSpeed) seconds
 *   0.035 → ~180s per rotation (very subtle)
 *   0.060 → ~105s per rotation
 *
 * FLOAT MOTION
 *   floatAmplitude: 0.18  →  0.05 (barely moves)
 *                              0.40 (very bouncy)
 *   floatSpeed: 0.28      →  0.10 (dream-like slowness)
 *                              0.60 (energetic)
 *
 * PARTICLE SIZE
 *   size: 0.020  →  0.012 (tiny, very subtle)
 *                    0.035 (bigger, more visible)
 *
 * COLOUR PROPORTION
 *   amberWeight: 0.80  →  0.20 (mostly cobalt)
 *                           0.95 (almost all amber)
 *
 * SPREAD / FIELD SIZE
 *   spread: 7  →  4 (compact cluster)
 *                 10 (wide, sparse)
 *
 * GLOBAL OPACITY
 *   Find `opacity={0.55}` in <pointsMaterial> and adjust.
 *   0.35 = very subtle background
 *   0.70 = visible but not distracting
 */
