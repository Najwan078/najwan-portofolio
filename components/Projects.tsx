"use client";

import { useRef } from "react";
import { projects } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/translations";
import ParticleBackground3D from "./ParticleBackground3D";
import Projects3DWheel from "./Projects3DWheel";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Projects Section ─────────────────────────────────────────────── */
export default function Projects() {
  const { lang } = useLanguage();
  const tr = t[lang].projects;
  const headingRef = useRef<HTMLDivElement>(null);

  // GSAP scroll reveal for section heading + description
  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = el.querySelectorAll("h2, p");
      gsap.set(targets, { opacity: 0, y: 30, willChange: "transform, opacity" });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        stagger: 0.1,
        onComplete: () => gsap.set(targets, { willChange: "auto" }),
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: headingRef }
  );

  return (
    <section id="projects" className="relative py-20 pb-10 overflow-x-hidden">
      <ParticleBackground3D variant="projects" />

      {/* Section Header */}
      <div ref={headingRef} className="px-4 sm:px-6 md:px-10 mx-auto max-w-6xl mb-8 text-center sm:text-left">
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-mist-100 max-w-2xl">
          {tr.heading}
        </h2>
        <p className="mt-4 max-w-xl text-mist-400">
          {tr.desc}
        </p>
      </div>

      {/* 3D Circular Carousel Wheel */}
      <div className="relative w-full">
        <Projects3DWheel items={projects} lang={lang} />
      </div>
    </section>
  );
}
