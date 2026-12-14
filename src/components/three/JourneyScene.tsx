"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Line, Sphere } from "@react-three/drei";
import * as THREE from "three";

export interface JourneyNode {
  id: string;
  label: string;
  period: string;
  accent: string;
}

const NODES: JourneyNode[] = [
  { id: "pakiza", label: "Pakiza Software Ltd", period: "2024–Present", accent: "#06B6D4" },
  { id: "aiub", label: "B.Sc. CSE · AIUB", period: "2020–2024", accent: "#6366F1" },
  { id: "hsc", label: "HSC · Milestone College", period: "2017–2019", accent: "#A855F7" },
  { id: "ssc", label: "SSC · Sristy Academic", period: "2015–2017", accent: "#10B981" },
];

function TimelineHelix({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
    }
    void delta;
  });

  const points: [number, number, number][] = NODES.map((_, idx) => [
    idx % 2 === 0 ? -0.45 : 0.45,
    1.65 - idx * 1.1,
    0,
  ]);

  return (
    <group ref={groupRef}>
      <Line points={points} color="#6366F1" lineWidth={2.5} transparent opacity={0.6} />

      {NODES.map((node, idx) => {
        const pos = points[idx];
        const isActive = activeId === node.id;
        return (
          <group key={node.id} position={pos}>
            <Sphere
              args={[isActive ? 0.24 : 0.17, 24, 24]}
              onClick={() => onSelect(node.id)}
              onPointerOver={() => onSelect(node.id)}
            >
              <meshStandardMaterial
                color={node.accent}
                emissive={node.accent}
                emissiveIntensity={isActive ? 1.5 : 0.55}
                metalness={0.7}
                roughness={0.2}
              />
            </Sphere>
            <Html
              position={[idx % 2 === 0 ? 0.38 : -0.38, 0, 0]}
              center
              style={{ pointerEvents: "none" }}
            >
              <div
                className={`w-32 rounded-xl border px-2.5 py-1.5 text-left backdrop-blur-md transition sm:w-40 sm:px-3 ${
                  isActive
                    ? "border-white/30 bg-[#0B1020]/95 shadow-[0_0_20px_rgba(99,102,241,0.45)]"
                    : "border-white/10 bg-[#050816]/80 opacity-75"
                }`}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#06B6D4]">
                  {node.period}
                </p>
                <p className="truncate text-xs font-bold text-white">{node.label}</p>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export function JourneyScene({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020]/60 sm:h-[420px] lg:h-[520px]">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 6.0 : 5.2], fov: isMobile ? 50 : 46 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={1.6} color="#06B6D4" />
        <pointLight position={[-4, -3, 3]} intensity={1.4} color="#A855F7" />
        <TimelineHelix activeId={activeId} onSelect={onSelect} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-0 right-0 px-2 text-center text-[10px] uppercase tracking-widest text-[#94A3B8] sm:text-[11px]">
        Tap a glowing node to inspect milestone
      </div>
    </div>
  );
}

