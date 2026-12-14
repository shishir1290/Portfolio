"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_CATEGORIES } from "@/data/portfolio";

interface GlobeProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

function TechGlobe({ activeCategory, onSelectCategory }: GlobeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = useMemo(() => {
    const all: {
      name: string;
      categoryId: string;
      color: string;
      position: [number, number, number];
    }[] = [];
    const flat = SKILL_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({ ...item, categoryId: cat.id, catAccent: cat.accent }))
    );
    const n = flat.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const radius = 2.15;

    flat.forEach((item, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      all.push({
        name: item.name,
        categoryId: item.categoryId,
        color: item.catAccent,
        position: [Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius],
      });
    });
    return all;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current && !hoveredNode) {
      groupRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe Core Globe */}
      <Sphere args={[1.65, 24, 24]}>
        <meshStandardMaterial
          color="#6366F1"
          emissive="#6366F1"
          emissiveIntensity={0.25}
          wireframe
          transparent
          opacity={0.22}
        />
      </Sphere>

      {nodes.map((node) => {
        const isHighlighted = activeCategory === "all" || activeCategory === node.categoryId;
        const isHovered = hoveredNode === node.name;
        return (
          <group key={node.name} position={node.position}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredNode(node.name);
              }}
              onPointerOut={() => setHoveredNode(null)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectCategory(node.categoryId);
              }}
              scale={isHovered ? 1.55 : isHighlighted ? 1.1 : 0.75}
            >
              <icosahedronGeometry args={[0.11, 1]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isHovered ? 1.4 : isHighlighted ? 0.7 : 0.15}
                transparent
                opacity={isHighlighted ? 0.95 : 0.3}
              />
            </mesh>
            {(isHovered || (activeCategory !== "all" && activeCategory === node.categoryId)) && (
              <Html distanceFactor={7} center style={{ pointerEvents: "none" }}>
                <div className="whitespace-nowrap rounded-lg border border-white/20 bg-[#050816]/90 px-2 py-0.5 text-[11px] font-medium text-white shadow-lg backdrop-blur-md">
                  {node.name}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function SkillsGlobeScene({ activeCategory, onSelectCategory }: GlobeProps) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]/50 sm:h-[360px] lg:h-[420px]">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 5.9 : 5.2], fov: isMobile ? 48 : 45 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#06B6D4" />
        <pointLight position={[-5, -3, 3]} intensity={1.2} color="#A855F7" />
        <TechGlobe activeCategory={activeCategory} onSelectCategory={onSelectCategory} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-0 right-0 px-2 text-center text-[10px] uppercase tracking-widest text-[#94A3B8] sm:text-[11px]">
        Drag to rotate · Tap any node to filter category
      </div>
    </div>
  );
}

