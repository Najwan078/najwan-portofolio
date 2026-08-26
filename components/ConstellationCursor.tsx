"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  alpha: number;
  baseAlpha: number;
  glowAlpha: number;
}

export default function ConstellationCursor() {
  const [mounted, setMounted] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringWrapperRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const dotWrapperRef = useRef<HTMLDivElement>(null);
  const dotInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);

    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      !window.matchMedia("(hover: hover)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || prefersReducedMotion) {
      setIsEnabled(false);
      return;
    }

    setIsEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!isEnabled || !mounted) return;

    const canvas = canvasRef.current;
    const ringWrapper = ringWrapperRef.current;
    const ringInner = ringInnerRef.current;
    const dotWrapper = dotWrapperRef.current;
    const dotInner = dotInnerRef.current;
    if (!canvas || !ringWrapper || !ringInner || !dotWrapper || !dotInner) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setupCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.scale(dpr, dpr);
    };

    setupCanvas();

    let mouseX = -1000;
    let mouseY = -1000;
    let targetX = mouseX;
    let targetY = mouseY;
    let isMouseInWindow = false;
    let isHoveringInteractive = false;

    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;

    let constellationIntensity = 0;

    const PARTICLE_COUNT = Math.min(60, Math.floor((width * height) / 24000));
    const particles: Particle[] = [];

    const AMBER_COLORS = ["rgba(200, 136, 30,", "rgba(223, 160, 64,"];
    const COBALT_COLORS = ["rgba(45, 79, 160,", "rgba(61, 98, 184,"];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const isAmber = Math.random() > 0.35;
      const colorPrefix = isAmber
        ? AMBER_COLORS[Math.floor(Math.random() * AMBER_COLORS.length)]
        : COBALT_COLORS[Math.floor(Math.random() * COBALT_COLORS.length)];
      const baseRadius = Math.random() * 1.5 + 1.0;
      const baseAlpha = Math.random() * 0.45 + 0.25;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        radius: baseRadius,
        baseRadius,
        color: colorPrefix,
        alpha: baseAlpha,
        baseAlpha,
        glowAlpha: 0,
      });
    }

    const handleResize = () => {
      setupCanvas();
    };
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isMouseInWindow) {
        isMouseInWindow = true;
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
      }
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleMouseLeave = () => {
      isMouseInWindow = false;
    };
    const handleMouseEnter = () => {
      isMouseInWindow = true;
    };
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, canvas, [data-interactive], .cursor-pointer, [tabindex]:not([tabindex="-1"])'
      );

      if (interactive) {
        if (!isHoveringInteractive) {
          isHoveringInteractive = true;
          gsap.to(ringInner, {
            scale: 1.65,
            borderColor: "rgba(223, 160, 64, 0.95)",
            boxShadow:
              "0 0 16px rgba(200, 136, 30, 0.5), inset 0 0 8px rgba(200, 136, 30, 0.2)",
            backgroundColor: "rgba(200, 136, 30, 0.08)",
            duration: 0.28,
            ease: "power2.out",
          });
          gsap.to(dotInner, {
            scale: 0.5,
            opacity: 0.5,
            duration: 0.2,
          });
        }
      } else {
        if (isHoveringInteractive) {
          isHoveringInteractive = false;
          gsap.to(ringInner, {
            scale: 1.0,
            borderColor: "rgba(200, 136, 30, 0.75)",
            boxShadow: "0 0 8px rgba(200, 136, 30, 0.25)",
            backgroundColor: "transparent",
            duration: 0.32,
            ease: "power2.out",
          });
          gsap.to(dotInner, {
            scale: 1.0,
            opacity: 1.0,
            duration: 0.25,
          });
        }
      }
    };
    document.addEventListener("mouseover", handlePointerOver, {
      passive: true,
    });

    let rafId: number;
    const CONSTELLATION_RADIUS = 180;
    const MAX_LINES = 4;

    const tick = () => {
      if (isMouseInWindow) {
        dotX += (targetX - dotX) * 0.75;
        dotY += (targetY - dotY) * 0.75;
        ringX += (targetX - ringX) * 0.20;
        ringY += (targetY - ringY) * 0.20;
        mouseX = dotX;
        mouseY = dotY;

        ringWrapper.style.opacity = "1";
        dotWrapper.style.opacity = "1";
        constellationIntensity += (1 - constellationIntensity) * 0.08;
      } else {
        ringWrapper.style.opacity = "0";
        dotWrapper.style.opacity = "0";
        constellationIntensity += (0 - constellationIntensity) * 0.1;
      }

      ringWrapper.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0)`;
      dotWrapper.style.transform = `translate3d(${dotX - 3}px, ${dotY - 3}px, 0)`;

      ctx.clearRect(0, 0, width, height);

      const nearby: { p: Particle; dist: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        else if (p.y > height + 10) p.y = -10;

        if (isMouseInWindow && constellationIntensity > 0.02) {
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONSTELLATION_RADIUS) {
            nearby.push({ p, dist });
          }
        }
      }

      nearby.sort((a, b) => a.dist - b.dist);
      const connectedCount = Math.min(nearby.length, MAX_LINES);
      const connectedSet = new Set<Particle>();

      for (let i = 0; i < connectedCount; i++) {
        const { p, dist } = nearby[i];
        connectedSet.add(p);

        const lineAlpha =
          (1 - dist / CONSTELLATION_RADIUS) * 0.42 * constellationIntensity;

        ctx.beginPath();
        ctx.moveTo(mouseX, mouseY);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = `rgba(200, 136, 30, ${lineAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        p.glowAlpha += (1 - p.glowAlpha) * 0.15;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!connectedSet.has(p)) {
          p.glowAlpha += (0 - p.glowAlpha) * 0.08;
        }

        const effectiveRadius = p.baseRadius + p.glowAlpha * 1.8;
        const effectiveAlpha = Math.min(1.0, p.baseAlpha + p.glowAlpha * 0.55);

        ctx.beginPath();
        ctx.arc(p.x, p.y, effectiveRadius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${effectiveAlpha.toFixed(2)})`;
        ctx.fill();

        if (p.glowAlpha > 0.1) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, effectiveRadius + 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 136, 30, ${(p.glowAlpha * 0.22).toFixed(
            2
          )})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseover", handlePointerOver);
      cancelAnimationFrame(rafId);
    };
  }, [isEnabled, mounted]);

  if (!mounted || !isEnabled) return null;

  return createPortal(
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 99998,
        overflow: "hidden",
      }}
    >
      {/* 1. Constellation Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 99998,
        }}
      />

      {/* 2. Custom Cursor Ring (28px) */}
      <div
        ref={ringWrapperRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 28,
          height: 28,
          pointerEvents: "none",
          zIndex: 99999,
          opacity: 0,
          willChange: "transform, opacity",
          transition: "opacity 0.2s ease-out",
        }}
      >
        <div
          ref={ringInnerRef}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: "1.5px solid rgba(200, 136, 30, 0.75)",
            boxShadow: "0 0 8px rgba(200, 136, 30, 0.25)",
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* 3. Custom Cursor Center Dot (6px) */}
      <div
        ref={dotWrapperRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          pointerEvents: "none",
          zIndex: 99999,
          opacity: 0,
          willChange: "transform, opacity",
          transition: "opacity 0.15s ease-out",
        }}
      >
        <div
          ref={dotInnerRef}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            backgroundColor: "#C8881E",
            boxShadow: "0 0 6px rgba(200, 136, 30, 0.8)",
            transformOrigin: "center center",
          }}
        />
      </div>
    </div>,
    document.body
  );
}
