"use client";

import { useRef, useState, useEffect, useCallback, Suspense } from "react";
import Image from "next/image";
import { Canvas } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { ArrowUpRight, Github, X, ExternalLink } from "lucide-react";
import gsap from "gsap";
import type { Project } from "@/lib/data";
import type { Lang } from "@/lib/translations";

const CFG = {
  radius: 2.8,
  autoSpeed: 0.16,
  dragFactor: 0.005,
  momentumDecay: 0.93,
  cardW: 200,
  cardH: 260,
  scaleMin: 0.50,
  scaleMax: 1.0,
  opacityMin: 0.20,
  opacityMax: 1.0,
  brightnessMin: 0.55,
  brightnessMax: 1.0,
} as const;

function lerp(cosAngle: number, min: number, max: number) {
  return min + ((cosAngle + 1) / 2) * (max - min);
}

function detectWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
  } catch { return false; }
}

function ProjectDetailModal({
  project, lang, onClose, reducedMotion,
}: {
  project: Project; lang: Lang; onClose: () => void; reducedMotion: boolean;
}) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
  const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

  useEffect(() => {
    const backdrop = backdropRef.current;
    const card = cardRef.current;
    if (!backdrop || !card) return;
    if (reducedMotion) {
      gsap.set(backdrop, { opacity: 1 });
      gsap.set(card, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    gsap.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
    gsap.fromTo(card, { opacity: 0, scale: 0.82, y: 24 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "power3.out", delay: 0.05 });
  }, [reducedMotion]);

  const handleClose = useCallback(() => {
    const backdrop = backdropRef.current;
    const card = cardRef.current;
    if (!backdrop || !card || reducedMotion) { onClose(); return; }
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(card, { opacity: 0, scale: 0.88, y: 16, duration: 0.28, ease: "power2.in" }, 0);
    tl.to(backdrop, { opacity: 0, duration: 0.28, ease: "power2.in" }, 0.04);
  }, [onClose, reducedMotion]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) handleClose();
  };

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
      style={{ background: "rgba(4,6,14,0.85)", backdropFilter: "blur(10px)" }}
      aria-modal="true" role="dialog" aria-label={project.title}
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-lg rounded-2xl overflow-hidden"
        style={{
          background: "rgba(10,12,20,0.98)",
          border: "1px solid rgba(200,136,30,0.30)",
          boxShadow: "0 0 60px rgba(200,136,30,0.18), 0 32px 80px rgba(0,0,0,0.8)",
          maxHeight: "90vh", overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={(e) => { e.stopPropagation(); handleClose(); }}
          aria-label="Close detail"
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-8 h-8 rounded-full border border-white/15 text-mist-300 hover:text-mist-100 hover:border-gold-400/50 transition-all duration-150"
          style={{ background: "rgba(10,12,20,0.90)" }}
        >
          <X size={14} />
        </button>
        {project.image && (
          <div className="relative w-full h-48 sm:h-56 shrink-0 overflow-hidden bg-ink-900">
            <Image src={project.image} alt={project.title} fill quality={95} sizes="(max-width:640px) 100vw,512px" className="object-cover object-top" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-ink-950/90 border border-gold-400/60 text-[10px] font-mono text-gold-400 font-bold">#{project.index}</span>
              {project.status === "live" && (
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />live
                </span>
              )}
            </div>
          </div>
        )}
        <div className="p-5 sm:p-6">
          <span className="text-[10px] font-mono tracking-widest uppercase text-gold-400 font-semibold">{category}</span>
          <h2 className="font-display font-bold text-lg sm:text-xl text-mist-100 leading-snug mt-1 mb-3">{project.title}</h2>
          <p className="text-sm text-mist-300 leading-relaxed mb-4">{description}</p>
          <div className="mb-5">
            <p className="text-[9px] font-mono tracking-widest uppercase text-mist-500 mb-2">Tech Stack</p>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span key={tech} className="text-[11px] font-mono rounded-md px-2.5 py-1 border border-white/10 text-mist-200 bg-white/5 font-medium">{tech}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 pt-4 border-t border-white/8">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-ink-950 transition-all duration-200 hover:brightness-110 active:scale-95"
                style={{ background: "linear-gradient(135deg, #C8881E, #E8A832)" }}
              >
                <ExternalLink size={14} />Live Demo
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-mist-200 border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200"
              >
                <Github size={14} />Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function WheelCard({
  project, index, total, currentAngle, lang, onHover, onUnhover, onCardClick, isExpanded,
}: {
  project: Project; index: number; total: number; currentAngle: number; lang: Lang;
  onHover: () => void; onUnhover: () => void; onCardClick: (p: Project) => void; isExpanded: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const baseTheta = (index / total) * Math.PI * 2;
  const theta = baseTheta + currentAngle;
  const x = Math.sin(theta) * CFG.radius;
  const z = Math.cos(theta) * CFG.radius;
  const cosAngle = Math.cos(theta);
  const depthScale = lerp(cosAngle, CFG.scaleMin, CFG.scaleMax);
  const baseOpacity = lerp(cosAngle, CFG.opacityMin, CFG.opacityMax);
  const depthOpacity = isExpanded ? baseOpacity * 0.25 : baseOpacity;
  const brightness = lerp(cosAngle, CFG.brightnessMin, CFG.brightnessMax);
  const zIndex = Math.round(((cosAngle + 1) / 2) * 200);
  const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
  const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

  return (
    <group position={[x, 0, z]}>
      <Html center zIndexRange={[0, 200]} style={{ zIndex, pointerEvents: "none" }}>
        <div
          style={{
            width: CFG.cardW, height: CFG.cardH,
            transform: `scale(${depthScale * (hovered ? 1.03 : 1.0)})`,
            opacity: depthOpacity,
            filter: `brightness(${brightness})${isExpanded ? " blur(1px)" : ""}`,
            transition: "transform 180ms cubic-bezier(0.4,0,0.2,1), opacity 300ms cubic-bezier(0.4,0,0.2,1), filter 300ms cubic-bezier(0.4,0,0.2,1)",
            pointerEvents: isExpanded ? "none" : "auto",
            cursor: "pointer", userSelect: "none", willChange: "transform, opacity",
          }}
          onClick={() => onCardClick(project)}
          onMouseEnter={() => { setHovered(true); onHover(); }}
          onMouseLeave={() => { setHovered(false); onUnhover(); }}
        >
          <div
            className={`relative w-full h-full flex flex-col rounded-xl overflow-hidden border transition-all duration-200 ${hovered ? "border-gold-400/80 shadow-[0_0_28px_rgba(200,136,30,0.45)] ring-1 ring-gold-400/40" : "border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.75)]"}`}
            style={{ background: "rgba(10,12,20,0.96)", backdropFilter: "blur(16px)" }}
          >
            {project.image && (
              <div className="relative w-full h-[92px] shrink-0 overflow-hidden border-b border-white/8 bg-ink-900">
                {!imgLoaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-ink-900 via-ink-800 to-ink-900" />}
                <Image src={project.image} alt={project.title} fill quality={85} sizes="200px" onLoad={() => setImgLoaded(true)}
                  className={`object-cover object-top transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"} ${imgLoaded ? "opacity-100" : "opacity-0"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-ink-950/90 border border-gold-400/50 text-[9px] font-mono text-gold-400 font-bold">#{project.index}</div>
              </div>
            )}
            <div className="flex-1 flex flex-col justify-between p-3 overflow-hidden">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono tracking-wider uppercase text-gold-400 font-semibold truncate">{category}</span>
                  {project.status === "live" && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />live
                    </span>
                  )}
                </div>
                <h3 className={`font-display font-bold text-[12px] leading-snug mb-1 line-clamp-2 transition-colors ${hovered ? "text-gold-400" : "text-mist-100"}`}>{project.title}</h3>
                <p className="text-[10px] text-mist-400 line-clamp-2 leading-relaxed">{description}</p>
              </div>
              <div>
                <div className="flex flex-wrap gap-1 mb-2 max-h-10 overflow-hidden">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="text-[8px] font-mono rounded px-1 py-0.5 border border-white/10 text-mist-300 bg-white/5">{tech}</span>
                  ))}
                </div>
                <div className="pt-1.5 border-t border-white/8 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gold-400">Click to expand <ArrowUpRight size={11} /></span>
                  {project.codeUrl && <span className="text-[9px] text-mist-400 flex items-center gap-1"><Github size={10} />Code</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}

function WheelScene({
  items, lang, onProjectClick, setIsHovered, currentAngle, expandedId,
}: {
  items: Project[]; lang: Lang; onProjectClick: (p: Project) => void;
  setIsHovered: (v: boolean) => void; currentAngle: number; expandedId: string | null;
}) {
  return (
    <>
      <ambientLight intensity={1.8} />
      <directionalLight position={[0, 6, 8]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[0, -4, -6]} intensity={1.0} color="#3D62B8" />
      {items.map((project, i) => (
        <WheelCard key={project.id} project={project} index={i} total={items.length}
          currentAngle={currentAngle} lang={lang}
          onHover={() => setIsHovered(true)} onUnhover={() => setIsHovered(false)}
          onCardClick={onProjectClick} isExpanded={expandedId !== null} />
      ))}
    </>
  );
}

function StaticProjectsGrid({ items, lang, reducedMotion }: { items: Project[]; lang: Lang; reducedMotion: boolean }) {
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  return (
    <>
      <div className="md:hidden">
        <div className="flex gap-4 px-6 pb-6 overflow-x-auto snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" } as React.CSSProperties}>
          {items.map((project) => {
            const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
            const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;
            return (
              <button key={project.id} onClick={() => setExpandedProject(project)}
                className="snap-center shrink-0 w-[76vw] max-w-[300px] rounded-2xl overflow-hidden text-left"
                style={{ background: "rgba(10,12,20,0.96)", border: "1px solid rgba(255,255,255,0.10)", boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}>
                {project.image && (
                  <div className="relative w-full h-36 overflow-hidden bg-ink-900">
                    <Image src={project.image} alt={project.title} fill quality={85} className="object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-ink-950/90 border border-gold-400/50 text-[9px] font-mono text-gold-400 font-bold">#{project.index}</div>
                  </div>
                )}
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-wider uppercase text-gold-400 font-semibold">{category}</span>
                    {project.status === "live" && <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />live</span>}
                  </div>
                  <h3 className="font-display font-bold text-sm text-mist-100 leading-snug line-clamp-2">{project.title}</h3>
                  <p className="text-[11px] text-mist-400 line-clamp-2 leading-relaxed">{description}</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.stack.slice(0, 3).map((s) => <span key={s} className="text-[9px] font-mono rounded px-1.5 py-0.5 border border-white/10 text-mist-300 bg-white/5">{s}</span>)}
                  </div>
                  <div className="pt-2 border-t border-white/8 flex items-center gap-1 text-[11px] font-semibold text-gold-400">Tap to expand <ArrowUpRight size={12} /></div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex justify-center gap-1.5 pb-2">{items.map((p) => <span key={p.id} className="h-1 w-6 rounded-full bg-gold-400/30" />)}</div>
      </div>
      <div className="hidden md:grid grid-cols-2 gap-6 max-w-5xl mx-auto px-6">
        {items.map((project) => {
          const category = lang === "en" && project.categoryEn ? project.categoryEn : project.category;
          const description = lang === "en" && project.descriptionEn ? project.descriptionEn : project.description;
          return (
            <button key={project.id} onClick={() => setExpandedProject(project)}
              className="group card-solid rounded-2xl overflow-hidden p-6 transition-all duration-300 hover:border-gold-400/40 text-left w-full">
              {project.image && (
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4 bg-ink-900 border border-white/10">
                  <Image src={project.image} alt={project.title} fill quality={90} className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                </div>
              )}
              <div className="flex items-center justify-between mb-2">
                <span className="eyebrow text-gold-400">#{project.index} · {category}</span>
                <span className="text-xs font-semibold text-gold-400 flex items-center gap-1">Click to expand <ArrowUpRight size={13} /></span>
              </div>
              <h3 className="font-display font-semibold text-lg text-mist-100 group-hover:text-gold-400 mb-2 transition-colors">{project.title}</h3>
              <p className="text-sm text-mist-400 mb-4 line-clamp-2 leading-relaxed">{description}</p>
              <div className="flex flex-wrap gap-1.5">{project.stack.map((s) => <span key={s} className="eyebrow border border-white/10 rounded px-2 py-0.5 text-mist-300">{s}</span>)}</div>
            </button>
          );
        })}
      </div>
      {expandedProject && <ProjectDetailModal project={expandedProject} lang={lang} onClose={() => setExpandedProject(null)} reducedMotion={reducedMotion} />}
    </>
  );
}

export default function Projects3DWheel({ items, lang }: { items: Project[]; lang: Lang }) {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [currentAngle, setCurrentAngle] = useState(0);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const dragDistRef = useRef(0);

  useEffect(() => {
    setWebGLSupported(detectWebGL());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMQ = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMQ);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => { mq.removeEventListener("change", onMQ); window.removeEventListener("resize", checkMobile); };
  }, []);

  const onPointerDown = useCallback((clientX: number) => {
    setIsDragging(true); lastXRef.current = clientX; velocityRef.current = 0; dragDistRef.current = 0;
  }, []);

  const onPointerMove = useCallback((clientX: number) => {
    if (!isDragging) return;
    const dx = clientX - lastXRef.current;
    lastXRef.current = clientX; dragDistRef.current += Math.abs(dx);
    const dAngle = dx * CFG.dragFactor;
    angleRef.current += dAngle; velocityRef.current = dAngle;
  }, [isDragging]);

  const onPointerUp = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (!isDragging) return;
    const onMM = (e: MouseEvent) => onPointerMove(e.clientX);
    const onMU = () => onPointerUp();
    const onTM = (e: TouchEvent) => { if (e.touches.length > 0) onPointerMove(e.touches[0].clientX); };
    const onTE = () => onPointerUp();
    window.addEventListener("mousemove", onMM); window.addEventListener("mouseup", onMU);
    window.addEventListener("touchmove", onTM, { passive: false }); window.addEventListener("touchend", onTE);
    return () => {
      window.removeEventListener("mousemove", onMM); window.removeEventListener("mouseup", onMU);
      window.removeEventListener("touchmove", onTM); window.removeEventListener("touchend", onTE);
    };
  }, [isDragging, onPointerMove, onPointerUp]);

  useEffect(() => {
    let animId: number; let lastTime = performance.now();
    const tick = (now: number) => {
      const delta = Math.min(0.1, (now - lastTime) / 1000); lastTime = now;
      if (!isDragging && !expandedProject) {
        if (!isHovered) angleRef.current += delta * CFG.autoSpeed;
        if (Math.abs(velocityRef.current) > 0.0001) { angleRef.current += velocityRef.current; velocityRef.current *= CFG.momentumDecay; }
      }
      setCurrentAngle(angleRef.current); animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isDragging, isHovered, expandedProject]);

  const handleProjectClick = (project: Project) => {
    if (dragDistRef.current < 12) setExpandedProject(project);
  };

  if (webGLSupported === false || reducedMotion || isMobile) {
    return <StaticProjectsGrid items={items} lang={lang} reducedMotion={reducedMotion} />;
  }

  return (
    <>
      <div className="relative w-full select-none"
        style={{ height: 620, cursor: isDragging ? "grabbing" : "grab" }}
        onMouseDown={(e) => { if (!expandedProject) onPointerDown(e.clientX); }}
        onTouchStart={(e) => { if (!expandedProject && e.touches.length > 0) onPointerDown(e.touches[0].clientX); }}>
        <div aria-hidden="true" style={{ position: "absolute", bottom: "12%", left: "50%", transform: "translateX(-50%)", width: "82%", paddingBottom: "22%", borderRadius: "50%", border: "1.5px solid rgba(200,136,30,0.38)", pointerEvents: "none", zIndex: 0, transition: "opacity 300ms", opacity: expandedProject ? 0.15 : 1 }} />
        <div aria-hidden="true" style={{ position: "absolute", bottom: "14%", left: "50%", transform: "translateX(-50%)", width: "74%", paddingBottom: "18%", borderRadius: "50%", border: "1px solid rgba(45,79,160,0.28)", pointerEvents: "none", zIndex: 0, transition: "opacity 300ms", opacity: expandedProject ? 0.1 : 1 }} />
        <Canvas camera={{ position: [0, 1.4, 8.0], fov: 52 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} dpr={[1, 2]} className="w-full h-full">
          <Suspense fallback={null}>
            <WheelScene items={items} lang={lang} onProjectClick={handleProjectClick} setIsHovered={setIsHovered} currentAngle={currentAngle} expandedId={expandedProject?.id ?? null} />
          </Suspense>
        </Canvas>
      </div>
      {expandedProject && <ProjectDetailModal project={expandedProject} lang={lang} onClose={() => setExpandedProject(null)} reducedMotion={reducedMotion} />}
    </>
  );
}
