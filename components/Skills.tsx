"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPython,
  SiFlask,
  SiDjango,
  SiHtml5,
  SiGithub,
  SiVercel,
  SiMysql,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import gsap from "gsap";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";
import ParticleBackground3D from "./ParticleBackground3D";

// ── Authentic Canva Logo SVG (Simple Icons path) ──────────────────────────────
function SiCanva({
  size = 44,
  className = "text-gold-400",
  color = "#C8881E",
}: {
  size?: number | string;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill={color}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Canva</title>
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z" />
    </svg>
  );
}

// ── Tech Stack Definitions (11 Skills) ────────────────────────────────────────
const techStack = [
  { name: "React", Icon: SiReact, key: "react" },
  { name: "Next.js", Icon: SiNextdotjs, key: "next" },
  { name: "Python", Icon: SiPython, key: "python" },
  { name: "TypeScript", Icon: SiTypescript, key: "typescript" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, key: "tailwind" },
  { name: "Flask", Icon: SiFlask, key: "flask" },
  { name: "GitHub", Icon: SiGithub, key: "github" },
  { name: "Vercel", Icon: SiVercel, key: "vercel" },
  { name: "Canva", Icon: SiCanva, key: "canva" },
  { name: "Django", Icon: SiDjango, key: "django" },
  { name: "HTML", Icon: SiHtml5, key: "html" },
  // Ikon memakai SiMysql agar selaras dengan kartu lain (mudah diganti dengan <img src="/icons/mysql.webp" /> bila diinginkan)
  { name: "MySQL", Icon: SiMysql, key: "mysql" },
  // Ikon memakai FaJava agar selaras dengan kartu lain (mudah diganti dengan <img src="/icons/java.png" /> bila diinginkan)
  { name: "Java", Icon: FaJava, key: "java" },
];

const pairs = techStack.reduce<(typeof techStack)[]>((acc, item, i) => {
  if (i % 2 === 0) acc.push([item]);
  else acc[acc.length - 1].push(item);
  return acc;
}, []);

// ── Individual Skill Card with GSAP Micro-Animations ─────────────────────────
function SkillCard({
  skill,
  index,
}: {
  skill: (typeof techStack)[number];
  index: number;
}) {
  const iconRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | gsap.core.Timeline | null>(null);

  const handleMouseEnter = () => {
    const el = iconRef.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Kill any active tween before starting
    if (tweenRef.current) tweenRef.current.kill();

    if (skill.key === "github") {
      // 1. Signature GitHub: "dadah / wave" tilt rotate loop
      tweenRef.current = gsap
        .timeline({ repeat: -1, yoyo: true })
        .fromTo(
          el,
          { rotation: -14, scale: 1.06 },
          { rotation: 14, scale: 1.06, duration: 0.42, ease: "power1.inOut" }
        );
    } else if (skill.key === "react") {
      // 2. Signature React: 360° spin loop
      tweenRef.current = gsap.to(el, {
        rotation: "+=360",
        scale: 1.12,
        duration: 1.8,
        ease: "none",
        repeat: -1,
      });
    } else if (skill.key === "vercel") {
      // 3. Signature Vercel: smooth pulse / breathe loop
      tweenRef.current = gsap.fromTo(
        el,
        { scale: 1.0 },
        { scale: 1.20, duration: 0.48, ease: "power1.inOut", repeat: -1, yoyo: true }
      );
    } else {
      // 4. Other icons (Python, TypeScript, Tailwind, Flask, Canva, Django, HTML, Next.js):
      // Springy scale + slight random angle with back.out
      const rot = (index % 2 === 0 ? 1 : -1) * (6 + (index % 3) * 2);
      tweenRef.current = gsap.to(el, {
        scale: 1.16,
        rotation: rot,
        duration: 0.45,
        ease: "back.out(1.7)",
      });
    }
  };

  const handleMouseLeave = () => {
    const el = iconRef.current;
    if (!el) return;

    // Kill repeating loop animation
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { rotation: 0, scale: 1, x: 0, y: 0 });
      return;
    }

    // Smooth, natural recovery transition
    gsap.to(el, {
      rotation: 0,
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.38,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const IconComponent = skill.Icon;

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="card-surface rounded-2xl px-8 py-8 sm:px-14 sm:py-10 flex flex-col items-center gap-3 w-36 sm:w-56 cursor-default hover:border-gold-400/40 transition-colors duration-300"
    >
      <div ref={iconRef} className="flex items-center justify-center will-change-transform">
        <IconComponent size={44} className="text-gold-400" color="#C8881E" />
      </div>
      <span className="text-sm sm:text-base text-mist-200 text-center font-medium select-none">
        {skill.name}
      </span>
    </div>
  );
}

// ── Skills Section Component ──────────────────────────────────────────────────
export default function Skills() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null);

  const { lang } = useLanguage();
  const tr = t[lang].skills;

  const pauseAutoRotate = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 4500); // Resume after 4.5s idle
  }, []);

  const handlePrev = useCallback(() => {
    setIndex((i) => (i - 1 + pairs.length) % pairs.length);
    pauseAutoRotate();
  }, [pauseAutoRotate]);

  const handleNext = useCallback(() => {
    setIndex((i) => (i + 1) % pairs.length);
    pauseAutoRotate();
  }, [pauseAutoRotate]);

  const handleDotClick = useCallback(
    (i: number) => {
      setIndex(i);
      pauseAutoRotate();
    },
    [pauseAutoRotate]
  );

  // Auto-rotate ticker
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % pairs.length);
    }, 3600);
    return () => clearInterval(id);
  }, [isPaused]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  return (
    <section id="skills" className="relative py-24 px-6 md:px-10 overflow-hidden">
      <ParticleBackground3D variant="skills" />

      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.h2
          className="font-display font-bold text-3xl sm:text-4xl text-mist-100 mb-12 text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {tr.heading}
        </motion.h2>

        {/* Carousel with Typographic Serif Prev/Next Buttons */}
        <div className="relative flex items-center justify-center gap-2 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
          {/* Typographic Serif Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous skill"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-mist-400/40 hover:text-gold-400 transition-colors duration-300 p-2 sm:p-4 select-none focus:outline-none focus-visible:text-gold-400 cursor-pointer shrink-0 leading-none"
          >
            ‹
          </button>

          {/* Cards Display Container */}
          <div className="flex-1 flex justify-center items-center min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="flex flex-wrap justify-center gap-4 sm:gap-6"
              >
                {pairs[index].map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Typographic Serif Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next skill"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-mist-400/40 hover:text-gold-400 transition-colors duration-300 p-2 sm:p-4 select-none focus:outline-none focus-visible:text-gold-400 cursor-pointer shrink-0 leading-none"
          >
            ›
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {pairs.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleDotClick(i)}
              aria-label={`Go to skill slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-400 ${
                i === index ? "w-6 bg-gold-400" : "w-1.5 bg-white/15 hover:bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

