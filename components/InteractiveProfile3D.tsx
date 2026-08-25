"use client";

/**
 * InteractiveProfile3D — 3D Interactive Profile (Dual-Sided Transparent Plane)
 * ──────────────────────────────────────────────────────────────────────────
 * Lighting & Material Calibration (r3f-materials & r3f-lighting skills):
 *   - Sisi DEPAN: 100% Full natural original brightness & contrast (MeshBasicMaterial
 *                 unlit, toneMapped=false, identical to source PNG).
 *   - Sisi BELAKANG: Photo remains vivid & bright while coated with a brilliant glossy
 *                   chrome & glass reflection (balanced metalness 0.45, roughness 0.10,
 *                   clearcoat 1.0, and 360° HDR Studio Environment lighting).
 *   - ZERO text, ZERO badges. 100% pure dual-sided photo cutout.
 */

import { useRef, useState, useEffect, useMemo, Suspense } from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { Move3d } from "lucide-react";

// ── CONFIGURATION & TUNING CONSTANTS ─────────────────────────────────
export const PROFILE_3D_CONFIG = {
  /** Drag sensitivity multiplier (higher = faster rotation per pixel dragged) */
  dragSensitivity: 0.0075,

  /** GSAP return animation duration in seconds */
  returnDuration: 1.2,

  /** GSAP return easing curve */
  returnEase: "power2.out",

  /** Maximum tilt angle on X-axis (pitch) in radians */
  maxPitch: Math.PI / 3.2,

  /** Dimensions in 3D world units (matches photo aspect ratio ~1:1.08) */
  cardWidth: 3.3,
  cardHeight: 3.6,
};

// ── 3D Dual-Sided Plane Component ─────────────────────────────────────

function ProfileCard3D({
  imageSrc,
  dragRotation,
}: {
  imageSrc: string;
  dragRotation: { x: number; y: number };
}) {
  const meshGroupRef = useRef<THREE.Group>(null);
  const backMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const { gl } = useThree();

  // Load the profile photo texture once with maximum sharpness & sRGB color
  const profileTexture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(imageSrc, (loadedTex) => {
      loadedTex.colorSpace = THREE.SRGBColorSpace;
      loadedTex.generateMipmaps = true;
      loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      const maxAniso = gl.capabilities.getMaxAnisotropy();
      loadedTex.anisotropy = maxAniso;
      loadedTex.needsUpdate = true;
    });
    return tex;
  }, [imageSrc, gl]);

  // Update rotation in frame loop smoothly
  useFrame(() => {
    if (!meshGroupRef.current) return;
    meshGroupRef.current.rotation.x = dragRotation.x;
    meshGroupRef.current.rotation.y = dragRotation.y;

    // Boost environment reflection when the back face is turned towards camera
    const isBackFacing = Math.cos(dragRotation.y) < 0.2;
    if (backMaterialRef.current) {
      backMaterialRef.current.envMapIntensity = isBackFacing ? 2.0 : 0.8;
    }
  });

  return (
    <group ref={meshGroupRef}>
      {/* ── SISI DEPAN: Foto Profil Asli (100% Terang & Natural Sebagaimana File Asli) ── */}
      <mesh position={[0, 0, 0.002]} raycast={() => null}>
        <planeGeometry args={[PROFILE_3D_CONFIG.cardWidth, PROFILE_3D_CONFIG.cardHeight]} />
        <meshBasicMaterial
          map={profileTexture}
          color="#FFFFFF"
          transparent={true}
          side={THREE.FrontSide}
          toneMapped={false}
          alphaTest={0.01}
          depthWrite={true}
        />
      </mesh>

      {/* ── SISI BELAKANG: Foto yang Sama (Mirrored) + Glossy Chrome Glass (Terang & Berkilau) ── */}
      <mesh position={[0, 0, -0.002]} rotation={[0, Math.PI, 0]} raycast={() => null}>
        <planeGeometry args={[PROFILE_3D_CONFIG.cardWidth, PROFILE_3D_CONFIG.cardHeight]} />
        <meshPhysicalMaterial
          ref={backMaterialRef}
          map={profileTexture}
          color="#FFFFFF"               // Menjaga foto tetap terang & cerah
          transparent={true}            // Mengikuti siluet foto transparan
          alphaTest={0.01}
          depthWrite={true}
          side={THREE.FrontSide}
          metalness={0.45}              // Cukup metallic untuk chrome, tapi tidak menelan warna foto
          roughness={0.10}              // Sangat mulus (glossy mirror)
          clearcoat={1.0}               // Lapisan pernis kaca bening di atas foto
          clearcoatRoughness={0.05}     // Pantulan specular tajam berkilau
          reflectivity={0.95}           // Pantulan cahaya tinggi
          envMapIntensity={2.0}         // Memantulkan cahaya studio HDR dengan jelas
        />
      </mesh>
    </group>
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

// ── Main Component ───────────────────────────────────────────────────

export default function InteractiveProfile3D({
  imageSrc = "/profile_nobg.png",
  alt = "Muhammad Najwan Pratomo",
}: {
  imageSrc?: string;
  alt?: string;
}) {
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [dragRotation, setDragRotation] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startRotationRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const returnTweenRef = useRef<gsap.core.Tween | null>(null);

  // Check WebGL and prefers-reduced-motion
  useEffect(() => {
    setWebGLSupported(detectWebGL());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // ── Mouse & Touch Drag Handlers ────────────────────────────────────
  const handlePointerDown = (clientX: number, clientY: number) => {
    if (returnTweenRef.current) {
      returnTweenRef.current.kill();
    }
    setIsDragging(true);
    setHasInteracted(true);
    dragStartRef.current = { x: clientX, y: clientY };
    startRotationRef.current = { ...dragRotation };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;

    const deltaX = clientX - dragStartRef.current.x;
    const deltaY = clientY - dragStartRef.current.y;

    const sensitivity = PROFILE_3D_CONFIG.dragSensitivity;

    let newPitch = startRotationRef.current.x + deltaY * sensitivity;
    let newYaw = startRotationRef.current.y + deltaX * sensitivity;

    // Clamp pitch to prevent flipping upside down
    newPitch = Math.max(-PROFILE_3D_CONFIG.maxPitch, Math.min(PROFILE_3D_CONFIG.maxPitch, newPitch));

    setDragRotation({
      x: newPitch,
      y: newYaw,
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // Smooth GSAP return to front face
    returnTweenRef.current = gsap.to(dragRotation, {
      x: 0,
      y: 0,
      duration: PROFILE_3D_CONFIG.returnDuration,
      ease: PROFILE_3D_CONFIG.returnEase,
      onUpdate: () => {
        setDragRotation({ ...dragRotation });
      },
    });
  };

  // Window-level listeners during drag
  useEffect(() => {
    if (!isDragging) return;

    const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handlePointerUp();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isDragging]);

  // ── Fallback Rendering (Static Next.js Image) ──────────────────────
  if (webGLSupported === false || reducedMotion) {
    return (
      <div className="relative flex flex-col items-center justify-center">
        <Image
          src={imageSrc}
          alt={alt}
          width={829}
          height={898}
          className="relative w-[200px] sm:w-[280px] md:w-full md:max-w-[520px] h-auto object-contain drop-shadow-[0_8px_40px_rgba(0,0,0,0.6)] select-none pointer-events-none"
          priority
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center select-none w-full max-w-[540px] aspect-[1/1.12]"
      onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
      onTouchStart={(e) => {
        if (e.touches.length > 0) {
          handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      style={{
        cursor: isDragging ? "grabbing" : "grab",
        touchAction: "none",
      }}
    >
      {/* 3D Canvas Viewport */}
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 48 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.75]} // Optimized pixel ratio ceiling
        className="w-full h-full"
      >
        {/* ── Direct Lighting: Menjamin kecerahan merata di kedua sisi ── */}
        <ambientLight intensity={1.5} />
        {/* Key light sisi depan */}
        <directionalLight position={[0, 3, 8]} intensity={2.0} color="#FFFFFF" />
        {/* Key light sisi belakang */}
        <directionalLight position={[0, 3, -8]} intensity={2.4} color="#FFFFFF" />
        {/* Amber & Cobalt rim lights untuk kontur dinamis */}
        <pointLight position={[-4, 2, -4]} intensity={2.0} color="#DFA040" />
        <pointLight position={[4, -2, -4]} intensity={1.5} color="#6080D0" />

        {/* ── 360° Studio HDR Environment untuk Refleksi Glossy & Terang ── */}
        <Environment preset="city" environmentIntensity={1.4}>
          {/* Main Key Chrome Light Highlight */}
          <Lightformer
            form="rect"
            intensity={5}
            color="#FFFFFF"
            scale={[10, 5]}
            position={[4, 5, -6]}
            target={[0, 0, 0]}
          />
          {/* Amber Accent Reflection Streak */}
          <Lightformer
            form="rect"
            intensity={4}
            color="#C8881E"
            scale={[12, 3]}
            position={[-5, 3, -5]}
          />
          {/* Cobalt Rim Reflection Ring */}
          <Lightformer
            form="ring"
            intensity={3}
            color="#3D62B8"
            scale={7}
            position={[0, -4, -6]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ProfileCard3D
            imageSrc={imageSrc}
            dragRotation={dragRotation}
          />
        </Suspense>
      </Canvas>

      {/* Visual Cue Hint Badge */}
      <div
        className={`absolute bottom-2 sm:bottom-4 px-3.5 py-1.5 rounded-full glass border border-gold-400/30 flex items-center gap-2 transition-all duration-300 pointer-events-none ${
          isDragging
            ? "opacity-90 scale-95 border-gold-400 bg-ink-900/90 text-gold-400"
            : hasInteracted
            ? "opacity-40 hover:opacity-100 text-mist-300"
            : "opacity-85 text-mist-200 animate-pulse"
        }`}
      >
        <Move3d size={14} className="text-gold-400 shrink-0" />
        <span className="text-[11px] sm:text-xs font-mono tracking-wide">
          {isDragging ? "Rotating 3D Chrome..." : "Drag to flip 3D"}
        </span>
      </div>
    </div>
  );
}
