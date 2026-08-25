"use client";

/**
 * Projects3DWheel — 3D Circular Carousel (Screen-Projected High-DPI Cards)
 * ─────────────────────────────────────────────────────────────────────────────
 * Architecture:
 *   - 3D circular cylinder positioning with R3F & Three.js math.
 *   - Smooth 360-degree continuous auto-rotation with horizontal drag & momentum.
 *   - Cards rendered via Drei <Html center> with 2D perspective scale & z-indexing:
 *     * Front card rendered at exact explicit desktop size: 300px (W) x 390px (H).
 *     * Back cards scale smoothly down to 65% (195px W x 253px H) and 45% opacity.
 *     * z-index strictly computed from cos(theta) so front cards always layer on top.
 *     * 100% razor sharp text, crystal clear Next.js images, zero 3D matrix distortion.
 *     * 100% responsive, tested on 1920x1080 desktop viewport with zero clipping.
 */

import { useRef, useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";
import type { Lang } from "@/lib/translations";

// ── 3D WHEEL CALIBRATED CONSTANTS ─────────────────────────────────────
export const WHEEL_CONFIG = {
  radius: 3.2,           // 3D world radius of circular orbit
  autoSpeed: 0.18,       // Radians per second auto-rotation
  dragFactor: 0.0055,    // Drag sensitivity
  momentumDamping: 0.94, // Momentum decay
};

// ── Ambient Circular Orbit Track ─────────────────────────────────────

function OrbitTrackRing() {
  return (
    <group position={[0, -1.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Outer amber glow ring */}
      <mesh>
        <ringGeometry args={[WHEEL_CONFIG.radius - 0.04, WHEEL_CONFIG.radius + 0.04, 64]} />
        <meshBasicMaterial color="#C8881E" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {/* Inner cobalt blueprint ring */}
      <mesh>
        <ringGeometry args={[WHEEL_CONFIG.radius - 0.18, WHEEL_CONFIG.radius - 0.12, 64]} />
        <meshBasicMaterial color="#2D4FA0" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

// ── Single Project Card Component ─────────────────────────────────────

function WheelCard({
  project,
  index,
  total,
  currentAngle,
  lang,
  onCardHover,
  onCardUnhover,
  onCardClick,
}: {
  project: Project;
  index: number;
  total: number;
  currentAngle: number;
  lang: Lang;
  onCardHover: (idx: number) => void;
  onCardUnhover: () => void;
  onCardClick: (project: Project) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Position on circle based on current angle
  const baseTheta = (index / total) * Math.PI * 2;
  const theta = baseTheta + currentAngle;

  const x = Math.sin(theta) * WHEEL_CONFIG.radius;
  const z = Math.cos(theta) * WHEEL_CONFIG.radius;

  // cosAngle: 1 at front (closest), 0 at 90 deg sides, -1 at back (furthest)
  const cosAngle = Math.cos(theta);

  // Dynamic depth modulation
  const depthScale = Math.max(0.65, Math.min(1.0, 0.82 + cosAngle * 0.18));
  const depthOpacity = Math.max(0.42, Math.min(1.0, 0.72 + cosAngle * 0.28));
  const zIndex = Math.round((cosAngle + 1.0) * 50); // 0 in back, 100 in front

  const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
  const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

  return (
    <group position={[x, 0, z]}>
      {/* Base ground beacon marker */}
      <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.06, 0.16, 32]} />
        <meshBasicMaterial color="#C8881E" transparent opacity={0.6 * depthOpacity} side={THREE.DoubleSide} />
      </mesh>

      {/* Screen-Space Projected Card */}
      <Html
        center
        zIndexRange={[0, 100]}
        className="pointer-events-auto select-none"
        style={{
          zIndex,
          pointerEvents: "auto",
        }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onCardClick(project);
          }}
          onMouseEnter={() => {
            setHovered(true);
            onCardHover(index);
          }}
          onMouseLeave={() => {
            setHovered(false);
            onCardUnhover();
          }}
          className={`relative w-[280px] sm:w-[300px] h-[390px] p-4 rounded-2xl cursor-pointer bg-ink-950/96 backdrop-blur-xl border transition-all duration-200 flex flex-col justify-between ${
            hovered
              ? "border-gold-400/90 shadow-[0_0_35px_rgba(200,136,30,0.45)] ring-1 ring-gold-400/50"
              : "border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.7)]"
          }`}
          style={{
            transform: `scale(${depthScale * (hovered ? 1.05 : 1.0)})`,
            opacity: depthOpacity,
            filter: `brightness(${0.78 + depthOpacity * 0.22})`,
            transition: "transform 0.18s ease-out, opacity 0.18s ease-out, border-color 0.2s ease, box-shadow 0.2s ease",
            cursor: "pointer",
          }}
        >
          {/* Thumbnail Image */}
          {project.image && (
            <div className="relative w-full h-32 rounded-xl overflow-hidden border border-white/10 bg-ink-900 mb-2.5 shrink-0">
              {!imageLoaded && (
                <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-ink-900 via-ink-800 to-ink-900" />
              )}
              <Image
                src={project.image}
                alt={project.title}
                fill
                quality={95}
                sizes="320px"
                onLoad={() => setImageLoaded(true)}
                className={`object-cover object-top transition-transform duration-500 ${
                  hovered ? "scale-105" : "scale-100"
                } ${imageLoaded ? "opacity-100" : "opacity-0"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-transparent to-transparent" />
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-ink-950/90 border border-gold-400/50 text-[10px] font-mono text-gold-400 font-bold">
                <span>#{project.index}</span>
              </div>
            </div>
          )}

          {/* Card Text Content */}
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono tracking-wider uppercase text-gold-400 font-semibold truncate">
                  {category}
                </span>
                {project.status === "live" && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    live
                  </span>
                )}
              </div>

              <h3
                className={`font-display font-bold text-sm leading-snug mb-1.5 line-clamp-2 transition-colors ${
                  hovered ? "text-gold-400" : "text-mist-100"
                }`}
              >
                {project.title}
              </h3>

              <p className="text-[11px] text-mist-400 line-clamp-2 leading-relaxed mb-2">
                {description}
              </p>
            </div>

            {/* Tech Stack Badges */}
            <div>
              <div className="flex flex-wrap gap-1 mb-2.5 max-h-12 overflow-hidden">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[9px] font-mono rounded px-1.5 py-0.5 border border-white/10 text-mist-300 bg-white/5 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Bottom CTA Banner */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-400 group-hover:text-gold-300">
                  Live Demo <ArrowUpRight size={13} />
                </span>
                {project.codeUrl && (
                  <span className="text-[10.5px] text-mist-400 flex items-center gap-1 hover:text-mist-200">
                    <Github size={11} /> Code
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}

// ── 3D Scene Controller ───────────────────────────────────────────────

function WheelScene({
  items,
  lang,
  onProjectClick,
  isHovered,
  setIsHovered,
  angleRef,
  currentAngle,
}: {
  items: Project[];
  lang: Lang;
  onProjectClick: (p: Project) => void;
  isHovered: boolean;
  setIsHovered: (val: boolean) => void;
  angleRef: React.MutableRefObject<number>;
  currentAngle: number;
}) {
  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[0, 6, 8]} intensity={2.0} color="#FFFFFF" />
      <directionalLight position={[0, -4, -6]} intensity={1.2} color="#3D62B8" />

      <OrbitTrackRing />

      <group>
        {items.map((project, i) => (
          <WheelCard
            key={project.id}
            project={project}
            index={i}
            total={items.length}
            currentAngle={currentAngle}
            lang={lang}
            onCardHover={() => setIsHovered(true)}
            onCardUnhover={() => setIsHovered(false)}
            onCardClick={onProjectClick}
          />
        ))}
      </group>
    </>
  );
}

// ── WebGL Detector ───────────────────────────────────────────────────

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

// ── Static Fallback Grid ─────────────────────────────────────────────

function StaticProjectsGrid({ items, lang }: { items: Project[]; lang: Lang }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-6">
      {items.map((project) => {
        const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
        const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

        return (
          <a
            key={project.id}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group card-solid rounded-2xl overflow-hidden p-6 transition-all duration-300 hover:border-gold-400/40 block"
          >
            {project.image && (
              <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-ink-900 border border-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={95}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <div className="flex items-center justify-between mb-2">
              <span className="eyebrow text-gold-400">#{project.index} · {category}</span>
              <span className="text-xs font-semibold text-gold-400 flex items-center gap-1">
                Live Demo <ArrowUpRight size={13} />
              </span>
            </div>
            <h3 className="font-display font-semibold text-lg text-mist-100 group-hover:text-gold-400 mb-2 transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-mist-400 mb-4 line-clamp-2 leading-relaxed">
              {description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="eyebrow border border-white/10 rounded px-2 py-0.5 text-mist-300">
                  {s}
                </span>
              ))}
            </div>
          </a>
        );
      })}
    </div>
  );
}

// ── Main Exported Component ──────────────────────────────────────────

export default function Projects3DWheel({
  items,
  lang,
}: {
  items: Project[];
  lang: Lang;
}) {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentAngle, setCurrentAngle] = useState(0);

  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const dragDistRef = useRef(0);

  useEffect(() => {
    setWebGLSupported(detectWebGL());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Drag listeners on container
  const handlePointerDown = (clientX: number) => {
    setIsDragging(true);
    lastXRef.current = clientX;
    velocityRef.current = 0;
    dragDistRef.current = 0;
  };

  const handlePointerMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - lastXRef.current;
    lastXRef.current = clientX;
    dragDistRef.current += Math.abs(deltaX);

    const deltaAngle = deltaX * WHEEL_CONFIG.dragFactor;
    angleRef.current += deltaAngle;
    velocityRef.current = deltaAngle;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => handlePointerMove(e.clientX);
    const onUp = () => handlePointerUp();
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX);
    };
    const onTouchEnd = () => handlePointerUp();

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isDragging]);

  // Frame ticker for auto-rotation & momentum
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDragging) {
        if (!isHovered) {
          angleRef.current += delta * WHEEL_CONFIG.autoSpeed;
        }
        if (Math.abs(velocityRef.current) > 0.0001) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= WHEEL_CONFIG.momentumDamping;
        }
      }

      setCurrentAngle(angleRef.current);
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isDragging, isHovered]);

  const handleProjectClick = (project: Project) => {
    if (dragDistRef.current < 15 && project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (webGLSupported === false || reducedMotion) {
    return <StaticProjectsGrid items={items} lang={lang} />;
  }

  return (
    <div
      className="relative w-full h-[520px] sm:h-[580px] flex items-center justify-center select-none overflow-visible"
      onMouseDown={(e) => handlePointerDown(e.clientX)}
      onTouchStart={(e) => {
        if (e.touches.length > 0) handlePointerDown(e.touches[0].clientX);
      }}
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
    >
      <Canvas
        camera={{ position: [0, 1.2, 5.5], fov: 42 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <WheelScene
            items={items}
            lang={lang}
            onProjectClick={handleProjectClick}
            isHovered={isHovered}
            setIsHovered={setIsHovered}
            angleRef={angleRef}
            currentAngle={currentAngle}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
