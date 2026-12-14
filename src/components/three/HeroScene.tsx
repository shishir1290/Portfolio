"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles, Torus, Octahedron, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

function MouseParallaxRig({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, pointer } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 0.3, 6.2), []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    target.set(pointer.x * 0.75, 0.3 + pointer.y * 0.45, 6.2);
    camera.position.lerp(target, Math.min(1, delta * 3));
    camera.lookAt(0, 0.1, 0);
  });

  return null;
}

function FuturisticWorkspace({ reducedMotion }: { reducedMotion: boolean }) {
  const coreRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x = Math.sin(t * 0.5) * 0.25 + 0.5;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.28;
      ring2Ref.current.rotation.y = Math.cos(t * 0.4) * 0.3;
    }
  });

  return (
    <group position={[1.4, -0.35, -0.4]}>
      {/* Futuristic Desk Base */}
      <group position={[0, -1.15, 0]}>
        <RoundedBox args={[3.6, 0.12, 1.65]} radius={0.04} smoothness={4}>
          <meshStandardMaterial color="#0b1020" metalness={0.75} roughness={0.25} />
        </RoundedBox>
        {/* Desk LED under-strip */}
        <mesh position={[0, -0.07, 0.78]}>
          <boxGeometry args={[3.4, 0.025, 0.03]} />
          <meshBasicMaterial color="#06B6D4" />
        </mesh>
        {/* Desk Legs */}
        <mesh position={[-1.55, -0.6, 0]}>
          <boxGeometry args={[0.1, 1.1, 1.3]} />
          <meshStandardMaterial color="#070b18" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[1.55, -0.6, 0]}>
          <boxGeometry args={[0.1, 1.1, 1.3]} />
          <meshStandardMaterial color="#070b18" metalness={0.6} roughness={0.4} />
        </mesh>

        {/* Ultrawide Monitor */}
        <group position={[0, 0.78, -0.32]}>
          <mesh position={[0, -0.45, 0]}>
            <boxGeometry args={[0.16, 0.55, 0.12]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
          </mesh>
          <RoundedBox args={[2.15, 1.12, 0.07]} radius={0.03} smoothness={4}>
            <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
          </RoundedBox>
          {/* Glowing Screen */}
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[2.02, 0.98]} />
            <meshStandardMaterial
              color="#0b1020"
              emissive="#4f46e5"
              emissiveIntensity={0.65}
              roughness={0.15}
            />
          </mesh>
          {/* Screen Accent Bars */}
          <mesh position={[-0.45, 0.15, 0.045]}>
            <planeGeometry args={[0.85, 0.12]} />
            <meshBasicMaterial color="#06B6D4" />
          </mesh>
          <mesh position={[0.25, -0.1, 0.045]}>
            <planeGeometry args={[1.15, 0.08]} />
            <meshBasicMaterial color="#A855F7" />
          </mesh>
          <mesh position={[-0.15, -0.28, 0.045]}>
            <planeGeometry args={[0.9, 0.06]} />
            <meshBasicMaterial color="#6366F1" />
          </mesh>
        </group>

        {/* Keyboard */}
        <RoundedBox args={[0.95, 0.04, 0.34]} radius={0.015} position={[-0.1, 0.08, 0.32]}>
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <mesh position={[-0.1, 0.102, 0.32]}>
          <planeGeometry args={[0.88, 0.26]} />
          <meshBasicMaterial color="#6366F1" transparent opacity={0.45} />
        </mesh>

        {/* PC Tower */}
        <RoundedBox args={[0.42, 0.72, 0.65]} radius={0.03} position={[1.35, 0.42, -0.1]}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
        </RoundedBox>
        <mesh position={[1.135, 0.42, -0.1]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.52, 0.56]} />
          <meshBasicMaterial color="#A855F7" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Central Floating Holographic Core */}
      <group ref={coreRef} position={[-0.1, 0.72, 0.55]}>
        <Icosahedron args={[0.42, 1]}>
          <meshStandardMaterial
            color="#6366F1"
            emissive="#6366F1"
            emissiveIntensity={0.7}
            wireframe
          />
        </Icosahedron>
        <Octahedron args={[0.22, 0]}>
          <meshStandardMaterial
            color="#06B6D4"
            emissive="#06B6D4"
            emissiveIntensity={1.2}
            metalness={0.9}
            roughness={0.1}
          />
        </Octahedron>
        <Torus ref={ring1Ref} args={[0.72, 0.016, 16, 72]}>
          <meshBasicMaterial color="#06B6D4" transparent opacity={0.75} />
        </Torus>
        <Torus ref={ring2Ref} args={[0.92, 0.012, 16, 72]}>
          <meshBasicMaterial color="#A855F7" transparent opacity={0.55} />
        </Torus>
      </group>

      {/* Orbiting Floating Tech Polyhedra */}
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={0.7}>
        <mesh position={[-2.1, 1.15, 0.4]}>
          <octahedronGeometry args={[0.22]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.9} floatIntensity={0.6}>
        <mesh position={[2.0, 1.35, -0.2]}>
          <dodecahedronGeometry args={[0.2]} />
          <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
      </Float>
      <Float speed={2.1} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[-1.7, -0.35, 1.1]}>
          <torusGeometry args={[0.16, 0.05, 12, 32]} />
          <meshStandardMaterial color="#6366F1" emissive="#6366F1" emissiveIntensity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsMobile(window.innerWidth < 768);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient CSS Glows */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#6366F1]/20 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[#06B6D4]/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#A855F7]/15 blur-[130px]" />

      <Canvas
        camera={{ position: [0, 0.3, 6.2], fov: isMobile ? 58 : 46 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 6, 4]} intensity={1.3} color="#e0e7ff" />
        <pointLight position={[-4, 2, 3]} intensity={2.2} color="#06B6D4" />
        <pointLight position={[4, 1, 2]} intensity={2.0} color="#A855F7" />
        <pointLight position={[0, -2, 3]} intensity={1.4} color="#6366F1" />

        <MouseParallaxRig reducedMotion={reducedMotion} />
        <FuturisticWorkspace reducedMotion={reducedMotion} />

        <Sparkles
          count={isMobile ? 45 : 95}
          scale={[12, 7, 6]}
          size={isMobile ? 1.5 : 2.1}
          speed={reducedMotion ? 0 : 0.35}
          opacity={0.55}
          color="#06B6D4"
        />
      </Canvas>
    </div>
  );
}

