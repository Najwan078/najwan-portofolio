"use client";

/**
 * useScrollReveal — GSAP ScrollTrigger fade-in + slide-up hook
 * ─────────────────────────────────────────────────────────────
 * Motion Design decisions (motion-design skill):
 *   Personality  : Premium (portfolio context)
 *   Easing       : power2.out = decelerate entrance (fast → gentle land)
 *   Duration     : 0.65s (scroll-triggered viewport reveals)
 *   y distance   : 40px (well within 1/3-screen rule)
 *   Stagger      : 80ms "standard" budget for cards/panels
 *   a11y         : prefers-reduced-motion → skip animation entirely
 */

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  /** CSS selector for children to stagger. If omitted, animates the ref itself. */
  selector?: string;
  /** y start offset in px. Default: 40 */
  y?: number;
  /** Animation duration in seconds. Default: 0.65 */
  duration?: number;
  /**
   * Stagger delay between sibling elements in seconds.
   * Default: 0.08 (80ms — "Standard" stagger budget from motion-design skill)
   */
  stagger?: number;
  /**
   * ScrollTrigger start. "top 88%" = fires when top of element hits 88% down viewport.
   * Lower % = fires later (element must travel deeper into view before animating).
   */
  triggerStart?: string;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const {
    selector,
    y = 40,
    duration = 0.65,
    stagger = 0.08,
    triggerStart = "top 88%",
  } = options;

  const containerRef = useRef<T>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      // ── prefers-reduced-motion: skip animation, show immediately ────
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      // ── Target: container itself or queried children ─────────────────
      const targets = selector
        ? gsap.utils.toArray<Element>(el.querySelectorAll(selector))
        : [el];
      if (targets.length === 0) return;

      // ── Set initial hidden state ─────────────────────────────────────
      gsap.set(targets, { opacity: 0, y, willChange: "transform, opacity" });

      // ── Scroll-triggered entrance animation ─────────────────────────
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        ease: "power2.out",   // decelerate — fast start, gentle landing (Premium archetype)
        stagger: targets.length > 1 ? stagger : 0,
        onComplete: () => {
          gsap.set(targets, { willChange: "auto" }); // cleanup GPU hint
        },
        scrollTrigger: {
          trigger: el,
          start: triggerStart,
          // once-only: play on enter, never reverse or replay
          toggleActions: "play none none none",
          // markers: true, // ← uncomment to debug trigger boundaries
        },
      });
    },
    { scope: containerRef } // useGSAP scope = auto cleanup on unmount
  );

  return containerRef;
}
