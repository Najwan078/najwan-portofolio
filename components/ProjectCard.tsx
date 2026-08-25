"use client";

/**
 * ProjectCard — scroll-triggered entrance via GSAP ScrollTrigger
 * ──────────────────────────────────────────────────────────────
 * Motion layers:
 *   Primary  : GSAP fade-in + slide-up (y:40→0, opacity:0→1)  ← scroll entrance
 *   Secondary: Framer Motion 3D tilt on hover                  ← interaction layer
 *   Ambient  : FloatingParticles in parent section             ← background life
 *
 * GSAP handles scroll entrance (cleaner API, better perf than whileInView).
 * Framer Motion handles tilt (spring physics, harder to replicate in GSAP).
 */

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { Project } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  /** Position index in a grid/list — drives stagger offset (0-based). */
  index?: number;
}) {
  const [loaded, setLoaded] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // ── GSAP scroll-triggered entrance ────────────────────────────────────
  useGSAP(
    () => {
      const el = wrapperRef.current;
      if (!el) return;

      // prefers-reduced-motion: show card immediately, skip animation
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Set initial hidden state (before ScrollTrigger fires)
      gsap.set(el, { opacity: 0, y: 40, willChange: "transform, opacity" });

      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        // power2.out = decelerate easing
        // fast start → gentle landing = "Premium" archetype (motion-design skill)
        ease: "power2.out",
        // Stagger via delay: each card in a grid gets +80ms per position.
        // 80ms = "Standard" stagger budget for cards (motion-design skill table).
        // Total stagger budget stays well under 500ms limit.
        delay: index * 0.08,
        onComplete: () => {
          gsap.set(el, { willChange: "auto" }); // release GPU compositing hint
        },
        scrollTrigger: {
          trigger: el,
          /**
           * Scroll trigger offset: "top 88%"
           * → Animation fires when the TOP of the card crosses 88% down the viewport.
           * → Cards feel proactive (start animating just before fully visible).
           *
           * To adjust timing:
           *   "top 80%" → fires slightly later (card must travel deeper into view)
           *   "top 95%" → fires much earlier (card barely enters viewport)
           */
          start: "top 88%",
          // once: true behavior — play on enter, never reverse or replay
          toggleActions: "play none none none",
        },
      });
    },
    { scope: wrapperRef, dependencies: [index] }
  );

  // ── Framer Motion 3D tilt (hover interaction) ──────────────────────────
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 280,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 280,
    damping: 28,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    // Outer wrapper: GSAP animates this (opacity + y)
    <div ref={wrapperRef} style={{ perspective: 800 }}>
      {/* Inner article: Framer Motion handles tilt only */}
      <motion.article
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative card-solid rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold-400/35 cursor-default"
      >
        {project.image && (
          <div className="relative w-full h-48 overflow-hidden border-b border-white/10 bg-ink-800">
            {!loaded && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-ink-800 via-ink-700 to-ink-800 bg-[length:200%_100%]" />
            )}
            <Image
              src={project.image}
              alt={project.title}
              fill
              onLoad={() => setLoaded(true)}
              className={`object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
            {/* top gold line on hover */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        )}

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between mb-4">
            <span className="eyebrow text-gold-400">
              #{project.index} · {project.category}
            </span>
            {project.status === "live" && (
              <span className="inline-flex items-center gap-1.5 eyebrow text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                live
              </span>
            )}
          </div>

          <h3 className="font-display font-semibold text-xl text-mist-100 mb-2.5 group-hover:text-gold-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-mist-400 leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="eyebrow rounded-md border border-white/10 px-2 py-1 text-mist-300 hover:border-gold-400/30 hover:text-gold-400/80 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5 pt-4 border-t border-white/10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors"
              >
                Live Demo <ArrowUpRight size={14} />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-mist-400 hover:text-mist-200 transition-colors"
              >
                Source Code <Github size={14} />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}