"use client";

import { useEffect, useRef } from "react";

/**
 * Fluid Aurora Background — Hero Section
 * ──────────────────────────────────────────────────────────────────
 * Color System: Midnight Artisan
 *   Base   : #080D18  Midnight Slate
 *   Accent : #C8881E  Burnished Amber   ← dominant in Hero (80%)
 *   Support: #2D4FA0  Cobalt Depth      ← minimal (3%)
 *
 * 5 fluid blobs: 3 amber + 1 cobalt + 1 amber-dark
 * per proportion table: Hero = 80% amber, 17% cobalt, 3% base
 */

interface Blob {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  phaseSpeed: number;
  colorA: [number, number, number];
  colorB: [number, number, number];
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let w = 0, h = 0;

    /**
     * Hero palette — Amber dominant (3 amber : 1 cobalt : 1 amber-dark)
     * Reflects 80% amber / 17% cobalt / 3% base proportion
     *
     * Amber family  : [200,136,30] #C8881E, [223,160,64] #DFA040, [160,104,14] #A0680E
     * Cobalt family : [45,79,160]  #2D4FA0, [61,98,184]  #3D62B8
     */
    const PALETTE: [number, number, number][] = [
      [200, 136, 30],   // Burnished Amber    — primary accent
      [223, 160, 64],   // Amber light        — warm highlight
      [160, 104, 14],   // Amber deep         — warm shadow
      [45,  79,  160],  // Cobalt Depth       — structural contrast
      [61,  98,  184],  // Cobalt mid         — secondary support
    ];

    const blobs: Blob[] = [];
    const BLOB_COUNT = 5;

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };

    const initBlobs = () => {
      blobs.length = 0;
      // Blobs 0,1,2 = amber family  → dominant
      // Blob 3      = cobalt         → subtle contrast
      // Blob 4      = cobalt mid     → very subtle
      const assignments = [
        [0, 1],  // amber ↔ amber-light
        [1, 2],  // amber-light ↔ amber-deep
        [0, 2],  // amber ↔ amber-deep
        [3, 4],  // cobalt ↔ cobalt-mid   (smaller radius)
        [2, 0],  // amber-deep ↔ amber
      ];
      for (let i = 0; i < BLOB_COUNT; i++) {
        const [ci, ci2] = assignments[i];
        const isCobalt = i === 3 || i === 4;
        blobs.push({
          x: Math.random() * w,
          y: Math.random() * h,
          // cobalt blobs smaller to stay at ~17% visual weight
          r: Math.min(w, h) * (isCobalt ? 0.16 + Math.random() * 0.12 : 0.28 + Math.random() * 0.20),
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.003 + Math.random() * 0.004,
          colorA: PALETTE[ci],
          colorB: PALETTE[ci2],
        });
      }
    };

    resize();
    initBlobs();

    const onResize = () => { resize(); initBlobs(); };
    window.addEventListener("resize", onResize);

    const lerpColor = (
      a: [number, number, number],
      b: [number, number, number],
      t: number
    ): [number, number, number] => [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t),
    ];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Vignette — pulls edges toward base #080D18
      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      vignette.addColorStop(0, "rgba(8,13,24,0)");
      vignette.addColorStop(1, "rgba(8,13,24,0.6)");

      for (const b of blobs) {
        b.phase += b.phaseSpeed;
        const pulse = Math.sin(b.phase) * 0.12;
        const r = b.r * (1 + pulse);

        b.x += b.vx;
        b.y += b.vy;

        if (b.x < -r * 0.4) b.vx = Math.abs(b.vx);
        if (b.x > w + r * 0.4) b.vx = -Math.abs(b.vx);
        if (b.y < -r * 0.4) b.vy = Math.abs(b.vy);
        if (b.y > h + r * 0.4) b.vy = -Math.abs(b.vy);

        const t = (Math.sin(b.phase * 0.7) + 1) / 2;
        const [cr, cg, cb] = lerpColor(b.colorA, b.colorB, t);

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r);
        grad.addColorStop(0,    `rgba(${cr},${cg},${cb},0.13)`);
        grad.addColorStop(0.45, `rgba(${cr},${cg},${cb},0.06)`);
        grad.addColorStop(1,    `rgba(${cr},${cg},${cb},0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(
          b.x, b.y,
          r * (1 + Math.sin(b.phase * 1.3) * 0.08),
          r * (1 + Math.cos(b.phase * 0.9) * 0.08),
          b.phase * 0.15,
          0, Math.PI * 2
        );
        ctx.fill();
      }

      // Vignette overlay
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);

      // Subtle grain texture for depth
      ctx.globalAlpha = 0.016;
      for (let i = 0; i < 180; i++) {
        const gx = Math.random() * w;
        const gy = Math.random() * h;
        const gs = Math.random() * 1.5;
        const bright = Math.random() * 255;
        ctx.fillStyle = `rgb(${bright},${bright},${bright})`;
        ctx.fillRect(gx, gy, gs, gs);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
