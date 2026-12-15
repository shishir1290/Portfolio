"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  Html,
  OrbitControls,
  RoundedBox,
  Sparkles,
  Text,
  useTexture,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import {
  Mail,
  Github,
  Linkedin,
  FileDown,
  User,
  FolderKanban,
  Cpu,
  Sun,
  Moon,
  Home,
  Briefcase,
  GraduationCap,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { PERSONAL_INFO } from "@/data/portfolio";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export type FrameStation = `frame-${number}`;

export type StudioStation =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "projects"
  | "contact"
  | FrameStation;

function isFrameStation(station: StudioStation): station is FrameStation {
  return station.startsWith("frame-");
}

function getWallFramePositions(count: number): [number, number, number][] {
  if (count <= 0) return [];
  if (count === 1) return [[0, 2.05, -0.95]];

  if (count <= 6) {
    const spacing = count <= 4 ? 0.88 : Math.min(0.88, 4.4 / (count - 1));
    const centerOffset = count === 4 ? 0.42 : 0;
    const startX = -((count - 1) * spacing) / 2 + centerOffset;
    return Array.from({ length: count }, (_, i) => [
      startX + i * spacing,
      2.0 + (i % 2 === 1 ? 0.1 : -0.02),
      -0.95,
    ]);
  }

  const cols = Math.ceil(count / 2);
  const spacing = Math.min(0.88, 4.4 / Math.max(1, cols - 1));
  const startX = -((cols - 1) * spacing) / 2;
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    return [startX + col * spacing, row === 0 ? 2.66 : 2.02, -0.95];
  });
}

function randomFrameColor(): string {
  const hue = Math.floor(Math.random() * 360);
  const sat = 68 + Math.floor(Math.random() * 18);
  const light = 48 + Math.floor(Math.random() * 12);
  return `hsl(${hue}, ${sat}%, ${light}%)`;
}

const HOME_CAMERA = {
  pos: [4.6, 2.65, 5.7] as [number, number, number],
  target: [-0.15, 1.0, -0.35] as [number, number, number],
};

// Zoom directly into the ultrawide monitor on the desk:
// Desk is at [0.75, 0, -1.1], Monitor is at [0, 1.42, -0.25] relative to desk => [0.75, 1.42, -1.35]
const MONITOR_CAMERA = {
  pos: [0.75, 1.42, 0.28] as [number, number, number],
  target: [0.75, 1.42, -1.35] as [number, number, number],
};

function getCameraPreset(
  station: StudioStation,
  aspect: number,
  framePositions: [number, number, number][] = []
) {
  const isPortrait = aspect < 0.95;

  if (station === "home") {
    if (isPortrait) {
      const pullback = Math.min(2.1, Math.max(1.25, 0.92 / Math.max(0.42, aspect)));
      return {
        pos: [2.4 * pullback * 0.65, 2.55 + 0.45 * pullback, 5.1 * pullback] as [number, number, number],
        target: [0.15, 1.05, -0.65] as [number, number, number],
      };
    }
    if (aspect < 1.2) {
      return {
        pos: [5.3, 2.95, 6.8] as [number, number, number],
        target: [0.0, 1.0, -0.45] as [number, number, number],
      };
    }
    return HOME_CAMERA;
  }

  if (isFrameStation(station)) {
    const index = Number(station.slice("frame-".length));
    const framePos = framePositions[index] ?? [0, 2.05, -0.95];
    // Desk group is at [0.75, 0, -1.1]
    const worldX = 0.75 + framePos[0];
    const worldY = framePos[1];
    const worldZ = -1.1 + framePos[2];
    return {
      pos: [worldX, worldY, isPortrait ? -0.15 : -0.84] as [number, number, number],
      target: [worldX, worldY, worldZ] as [number, number, number],
    };
  }

  if (isPortrait) {
    return {
      pos: [0.75, 1.42, 0.95] as [number, number, number],
      target: MONITOR_CAMERA.target,
    };
  }
  return MONITOR_CAMERA;
}

function CameraRig({
  station,
  aspect,
  fov,
  framePositions,
  controlsRef,
  transitioningRef,
}: {
  station: StudioStation;
  aspect: number;
  fov: number;
  framePositions: [number, number, number][];
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  transitioningRef: React.MutableRefObject<boolean>;
}) {
  const { camera } = useThree();
  const initialPreset = useMemo(() => getCameraPreset("home", aspect, framePositions), []);
  const desiredPos = useMemo(() => new THREE.Vector3(...initialPreset.pos), [initialPreset]);
  const desiredTarget = useMemo(() => new THREE.Vector3(...initialPreset.target), [initialPreset]);
  const prevStation = useRef<StudioStation>(station);
  const initialized = useRef(false);

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera && camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, fov]);

  useEffect(() => {
    const preset = getCameraPreset(station, aspect, framePositions);

    if (!initialized.current) {
      initialized.current = true;
      camera.position.set(...preset.pos);
      if (controlsRef.current) {
        controlsRef.current.target.set(...preset.target);
        controlsRef.current.update();
      }
      return;
    }

    if (prevStation.current !== station) {
      prevStation.current = station;
      desiredPos.set(...preset.pos);
      desiredTarget.set(...preset.target);
      transitioningRef.current = true;
    }
  }, [station, aspect, camera, controlsRef, desiredPos, desiredTarget, transitioningRef]);

  useFrame((_, delta) => {
    if (!transitioningRef.current) return;
    const step = Math.min(1, delta * 3.8);
    camera.position.lerp(desiredPos, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, step);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos) < 0.025) {
      transitioningRef.current = false;
    }
  });

  return null;
}

function KeyboardPanRig({
  controlsRef,
  transitioningRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  transitioningRef: React.MutableRefObject<boolean>;
}) {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});
  const rightVec = useMemo(() => new THREE.Vector3(), []);
  const upVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      keys.current[e.key.toLowerCase()] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    const k = keys.current;
    const moveX = (k["arrowright"] || k["d"] ? 1 : 0) - (k["arrowleft"] || k["a"] ? 1 : 0);
    const moveY = (k["arrowup"] || k["w"] ? 1 : 0) - (k["arrowdown"] || k["s"] ? 1 : 0);
    if (moveX === 0 && moveY === 0) return;

    transitioningRef.current = false;
    const speed = delta * 2.6;
    rightVec.setFromMatrixColumn(camera.matrix, 0).multiplyScalar(moveX * speed);
    upVec.setFromMatrixColumn(camera.matrix, 1).multiplyScalar(moveY * speed);

    camera.position.add(rightVec).add(upVec);
    if (controlsRef.current) {
      controlsRef.current.target.add(rightVec).add(upVec);
      controlsRef.current.update();
    }
  });

  return null;
}

function InteractiveShelfLabel({
  label,
  position,
  color,
  lightColor,
  lampOn,
  active,
  onClick,
}: {
  label: string;
  position: [number, number, number];
  color: string;
  lightColor: string;
  lampOn: boolean;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const displayColor = lampOn ? lightColor : hovered || active ? "#FFFFFF" : color;

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Text
        fontSize={0.22}
        letterSpacing={0.08}
        color={displayColor}
        anchorX="center"
        anchorY="middle"
      >
        {label}
        <meshStandardMaterial
          color={displayColor}
          emissive={lampOn ? lightColor : color}
          emissiveIntensity={lampOn ? (hovered || active ? 0.45 : 0.15) : hovered || active ? 1.8 : 0.9}
        />
      </Text>
    </group>
  );
}

function SocialCube({
  icon,
  title,
  position,
  color,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  position: [number, number, number];
  color: string;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      scale={hovered ? 1.08 : 1}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.04} smoothness={4}>
        <meshStandardMaterial
          color={hovered ? color : "#1e293b"}
          emissive={color}
          emissiveIntensity={hovered ? 0.95 : 0.35}
          metalness={0.5}
          roughness={0.3}
        />
      </RoundedBox>
      <Html transform position={[0, 0, 0.195]} distanceFactor={1.45} center>
        <button
          type="button"
          title={title}
          aria-label={title}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="flex h-12 w-12 items-center justify-center rounded-lg text-white transition hover:scale-110"
        >
          {icon}
        </button>
      </Html>
    </group>
  );
}

function MonitorScreenContent({
  station,
  onSelectStation,
  onSelectProject,
  lampOn,
  isMobile,
}: {
  station: StudioStation;
  onSelectStation: (s: StudioStation) => void;
  onSelectProject: (p: ProjectItem) => void;
  lampOn: boolean;
  isMobile: boolean;
}) {
  const isHomeOrFrame = station === "home" || isFrameStation(station);

  return (
    <Html
      transform
      position={[0, 0, 0.038]}
      distanceFactor={0.38}
      occlude="blending"
      style={{
        width: "1840px",
        height: "940px",
      }}
    >
      <div
        style={{ zoom: 2 }}
        className={`flex h-[470px] w-[920px] flex-col overflow-hidden rounded-xl border transition-colors duration-300 ${
          lampOn
            ? "border-indigo-300 bg-white/95 text-slate-900 shadow-[0_0_40px_rgba(99,102,241,0.22)]"
            : "border-[#06B6D4]/50 bg-[#050816]/95 text-[#F8FAFC] shadow-[0_0_40px_rgba(6,182,212,0.35)]"
        }`}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        {isHomeOrFrame ? (
          <div
            className={`flex h-full w-full items-center justify-between gap-8 px-10 py-8 ${
              lampOn
                ? "bg-gradient-to-br from-slate-50 via-white to-indigo-50"
                : "bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#17153b]"
            }`}
          >
            <div className="max-w-lg space-y-4">
              <p
                className={`font-display text-xs font-bold uppercase tracking-[0.28em] ${
                  lampOn ? "text-cyan-600" : "text-[#22D3EE]"
                }`}
              >
                HELLO, I&apos;M
              </p>
              <h1
                className={`font-display text-4xl font-bold leading-tight ${
                  lampOn ? "text-slate-900" : "text-white"
                }`}
              >
                {PERSONAL_INFO.name}
              </h1>
              <p
                className={`inline-block rounded-lg border px-3 py-1 font-display text-xs font-bold tracking-widest ${
                  lampOn
                    ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                    : "border-[#6366F1]/50 bg-[#6366F1]/15 text-[#C084FC]"
                }`}
              >
                FULL STACK DEVELOPER
              </p>
              <p
                className={`text-sm leading-relaxed ${
                  lampOn ? "text-slate-600" : "text-[#CBD5E1]"
                }`}
              >
                &ldquo;{PERSONAL_INFO.tagline}&rdquo;
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectStation("projects")}
                  className="rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-4 py-2 text-xs font-semibold text-white transition hover:scale-105"
                >
                  Explore My Work →
                </button>
                <button
                  type="button"
                  onClick={() => onSelectStation("about")}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    lampOn
                      ? "border-slate-300 bg-slate-100 text-slate-800 hover:border-cyan-500"
                      : "border-white/20 bg-white/10 text-white hover:border-[#22D3EE]"
                  }`}
                >
                  About Me
                </button>
                <a
                  href={PERSONAL_INFO.cvPath}
                  download="MD_Sadmanur_Islam_Shishir_CV.pdf"
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    lampOn
                      ? "border-slate-300 bg-slate-100 text-slate-800 hover:border-purple-500"
                      : "border-white/20 bg-white/10 text-white hover:border-[#C084FC]"
                  }`}
                >
                  Download CV
                </a>
                <button
                  type="button"
                  onClick={() => onSelectStation("contact")}
                  className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                    lampOn
                      ? "border-slate-300 bg-slate-100 text-slate-800 hover:border-indigo-500"
                      : "border-white/20 bg-white/10 text-white hover:border-[#818CF8]"
                  }`}
                >
                  Contact
                </button>
              </div>
            </div>

            <div
              className={`relative flex h-64 w-56 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-lg ${
                lampOn
                  ? "border-indigo-200 bg-slate-100"
                  : "border-[#06B6D4]/50 bg-[#050816] shadow-[0_0_35px_rgba(6,182,212,0.3)]"
              }`}
            >
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        ) : isMobile ? (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-3 px-8 text-center ${
              lampOn ? "bg-slate-50 text-slate-900" : "bg-[#050816] text-white"
            }`}
          >
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[#06B6D4]">
              SHISHIR.OS // {station.toUpperCase()}
            </p>
            <p className="font-display text-2xl font-bold">
              Active in Mobile View
            </p>
          </div>
        ) : (
          <>
            {/* Monitor OS Top Bar */}
            <div
              className={`flex shrink-0 items-center justify-between border-b px-5 py-2.5 ${
                lampOn
                  ? "border-slate-200 bg-slate-100"
                  : "border-white/15 bg-[#0B1020]"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span
                  className={`ml-3 font-display text-xs font-bold uppercase tracking-widest ${
                    lampOn ? "text-indigo-600" : "text-[#06B6D4]"
                  }`}
                >
                  SHISHIR.OS // {station.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {(
                  [
                    "about",
                    "skills",
                    "experience",
                    "education",
                    "projects",
                    "contact",
                  ] as StudioStation[]
                ).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onSelectStation(tab)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition ${
                      station === tab
                        ? "bg-[#6366F1] text-white"
                        : lampOn
                          ? "text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                          : "text-[#94A3B8] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {tab === "projects" ? "works" : tab}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => onSelectStation("home")}
                  className={`ml-2 rounded-lg border px-3 py-1 text-[11px] font-semibold transition ${
                    lampOn
                      ? "border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                      : "border-[#06B6D4]/50 bg-[#06B6D4]/15 text-[#06B6D4] hover:bg-[#06B6D4]/30"
                  }`}
                >
                  ← Back to Room
                </button>
              </div>
            </div>

            {/* Scrollable Page Content Inside Monitor */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-2 [&>section]:py-6">
              {station === "about" && <AboutSection />}
              {station === "skills" && <SkillsSection />}
              {station === "experience" && <JourneySection mode="experience" inMonitor />}
              {station === "education" && <JourneySection mode="education" inMonitor />}
              {station === "projects" && <ProjectsSection onSelectProject={onSelectProject} />}
              {station === "contact" && <ContactSection />}
            </div>
          </>
        )}
      </div>
    </Html>
  );
}

function getFrameSize(tex: THREE.Texture, targetHeight: number, maxWidth: number) {
  const img = tex.image as { width?: number; height?: number } | undefined;
  const aspect = img?.width && img?.height ? img.width / img.height : 1;
  let imgH = targetHeight;
  let imgW = imgH * aspect;
  if (imgW > maxWidth) {
    imgW = maxWidth;
    imgH = imgW / aspect;
  }
  return { imgW, imgH, frameW: imgW + 0.08, frameH: imgH + 0.08 };
}

function WallPortraitFrames({
  activeStation,
  onSelectStation,
  frameImages,
  framePositions,
}: {
  activeStation: StudioStation;
  onSelectStation: (s: StudioStation) => void;
  frameImages: string[];
  framePositions: [number, number, number][];
}) {
  const textures = useTexture(frameImages);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const frameColors = useMemo(
    () => frameImages.map(() => randomFrameColor()),
    [frameImages]
  );

  useEffect(() => {
    document.body.style.cursor = hoveredId ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredId]);

  const frames = frameImages.map((_, index) => {
    const tex = textures[index];
    const id: FrameStation = `frame-${index}`;
    const pos = framePositions[index] ?? [0, 2.05, -0.95];
    const border = frameColors[index] ?? "#6366F1";
    const size = getFrameSize(tex, 0.52, 0.72);
    return { id, tex, pos, border, size };
  });

  return (
    <group>
      {frames.map((frame) => {
        const isActive = activeStation === frame.id;
        const isHovered = hoveredId === frame.id;
        return (
          <group
            key={frame.id}
            position={frame.pos}
            scale={isHovered && !isActive ? 1.04 : 1}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(frame.id);
            }}
            onPointerOut={() => setHoveredId(null)}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation(isActive ? "home" : frame.id);
            }}
          >
            <RoundedBox args={[frame.size.frameW, frame.size.frameH, 0.05]} radius={0.02}>
              <meshStandardMaterial
                color={frame.border}
                emissive={frame.border}
                emissiveIntensity={isActive || isHovered ? 0.5 : 0.16}
                roughness={0.45}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.028]}>
              <planeGeometry args={[frame.size.imgW, frame.size.imgH]} />
              <meshBasicMaterial map={frame.tex} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

const TIC_TAC_TOE_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkTicTacToeWinner(board: ("X" | "O" | null)[]) {
  for (const line of TIC_TAC_TOE_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

function pickAiMove(board: ("X" | "O" | null)[]): number | null {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return null;

  // 1. Win if possible
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = "O";
    if (checkTicTacToeWinner(copy)?.winner === "O") return idx;
  }
  // 2. Block player X
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = "X";
    if (checkTicTacToeWinner(copy)?.winner === "X") return idx;
  }
  // 3. Take center or corner
  if (board[4] === null) return 4;
  const corners = [0, 2, 6, 8].filter((i) => board[i] === null);
  if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
  return empty[Math.floor(Math.random() * empty.length)];
}

function TicTacToeWallGame({ lampOn }: { lampOn: boolean }) {
  const [board, setBoard] = useState<("X" | "O" | null)[]>(() => Array(9).fill(null));
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);
  const [aiThinking, setAiThinking] = useState(false);

  const winResult = useMemo(() => checkTicTacToeWinner(board), [board]);
  const isDraw = !winResult && board.every((cell) => cell !== null);
  const isGameOver = Boolean(winResult) || isDraw;

  useEffect(() => {
    document.body.style.cursor = hoveredCell !== null ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredCell]);

  useEffect(() => {
    if (!aiThinking || isGameOver) return;
    const timer = window.setTimeout(() => {
      setBoard((prev) => {
        if (checkTicTacToeWinner(prev) || prev.every((c) => c !== null)) return prev;
        const move = pickAiMove(prev);
        if (move === null) return prev;
        const next = [...prev];
        next[move] = "O";
        return next;
      });
      setAiThinking(false);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [aiThinking, isGameOver]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setAiThinking(false);
  };

  const handleCellClick = (index: number) => {
    if (isGameOver) {
      resetGame();
      return;
    }
    if (aiThinking || board[index] !== null) return;
    const next = [...board];
    next[index] = "X";
    setBoard(next);
    if (!checkTicTacToeWinner(next) && next.some((c) => c === null)) {
      setAiThinking(true);
    }
  };

  const cellCoords: [number, number][] = [
    [-0.45, 0.45],
    [0, 0.45],
    [0.45, 0.45],
    [-0.45, 0],
    [0, 0],
    [0.45, 0],
    [-0.45, -0.45],
    [0, -0.45],
    [0.45, -0.45],
  ];

  const statusText = winResult
    ? winResult.winner === "X"
      ? "YOU WIN! (Click to Reset)"
      : "AI WINS! (Click to Reset)"
    : isDraw
      ? "DRAW! (Click to Reset)"
      : aiThinking
        ? "AI THINKING..."
        : "TIC-TAC-TOE · YOUR TURN (X)";

  return (
    <group position={[3.85, 1.95, -2.06]}>
      {/* Neon Grid Divider Bars */}
      {[-0.225, 0.225].map((pos) => (
        <React.Fragment key={pos}>
          <mesh position={[pos, 0, 0.025]}>
            <boxGeometry args={[0.022, 1.32, 0.02]} />
            <meshBasicMaterial color={lampOn ? "#6366F1" : "#334155"} />
          </mesh>
          <mesh position={[0, pos, 0.025]}>
            <boxGeometry args={[1.32, 0.022, 0.02]} />
            <meshBasicMaterial color={lampOn ? "#6366F1" : "#334155"} />
          </mesh>
        </React.Fragment>
      ))}

      {/* 3x3 Interactive Cells */}
      {cellCoords.map(([cx, cy], idx) => {
        const value = board[idx];
        const isWinningCell = winResult?.line.includes(idx) ?? false;
        const isHovered = hoveredCell === idx && !value && !aiThinking;

        return (
          <group
            key={idx}
            position={[cx, cy, 0]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredCell(idx);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoveredCell(null);
            }}
            onClick={(e) => {
              e.stopPropagation();
              handleCellClick(idx);
            }}
          >
            {/* Cell Tile */}
            <RoundedBox args={[0.38, 0.38, 0.04]} radius={0.02}>
              <meshStandardMaterial
                color={
                  isWinningCell
                    ? winResult?.winner === "X"
                      ? "#0891b2"
                      : "#be185d"
                    : lampOn
                      ? isHovered
                        ? "#cbd5e1"
                        : "#94a3b8"
                      : isHovered
                        ? "#232946"
                        : "#15192b"
                }
                emissive={
                  isWinningCell
                    ? winResult?.winner === "X"
                      ? "#06B6D4"
                      : "#EC4899"
                    : isHovered
                      ? "#06B6D4"
                      : "#000000"
                }
                emissiveIntensity={isWinningCell ? 0.55 : isHovered ? 0.25 : 0}
                roughness={0.6}
                metalness={0.15}
              />
            </RoundedBox>

            {/* X Piece (Glowing Cyan Cross) */}
            {value === "X" && (
              <group position={[0, 0, 0.035]}>
                <mesh rotation={[0, 0, Math.PI / 4]}>
                  <boxGeometry args={[0.24, 0.048, 0.025]} />
                  <meshStandardMaterial
                    color="#22D3EE"
                    emissive="#06B6D4"
                    emissiveIntensity={isWinningCell ? 1.4 : 0.85}
                  />
                </mesh>
                <mesh rotation={[0, 0, -Math.PI / 4]}>
                  <boxGeometry args={[0.24, 0.048, 0.025]} />
                  <meshStandardMaterial
                    color="#22D3EE"
                    emissive="#06B6D4"
                    emissiveIntensity={isWinningCell ? 1.4 : 0.85}
                  />
                </mesh>
              </group>
            )}

            {/* O Piece (Glowing Pink Ring) */}
            {value === "O" && (
              <mesh position={[0, 0, 0.035]}>
                <torusGeometry args={[0.1, 0.026, 14, 32]} />
                <meshStandardMaterial
                  color="#F472B6"
                  emissive="#EC4899"
                  emissiveIntensity={isWinningCell ? 1.4 : 0.85}
                />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Vertical Neon Accent Bars flanking Board */}
      <mesh position={[-0.78, 0, 0.02]}>
        <boxGeometry args={[0.04, 1.4, 0.03]} />
        <meshBasicMaterial color="#06B6D4" />
      </mesh>
      <mesh position={[0.78, 0, 0.02]}>
        <boxGeometry args={[0.04, 1.4, 0.03]} />
        <meshBasicMaterial color="#EC4899" />
      </mesh>

      {/* Status & Reset Label */}
      <Text
        position={[0, 0.84, 0.03]}
        fontSize={0.075}
        color={
          winResult
            ? winResult.winner === "X"
              ? "#22D3EE"
              : "#F472B6"
            : lampOn
              ? "#0f172a"
              : "#e2e8f0"
        }
        anchorX="center"
        anchorY="middle"
      >
        {statusText}
      </Text>
      <Text
        position={[0, -0.82, 0.03]}
        fontSize={0.068}
        color={lampOn ? "#4f46e5" : "#22D3EE"}
        anchorX="center"
        anchorY="middle"
        onClick={(e) => {
          e.stopPropagation();
          resetGame();
        }}
      >
        ↺ RESET GAME
      </Text>
    </group>
  );
}

function StudioRoom({
  activeStation,
  onSelectStation,
  onSelectProject,
  lampOn,
  onToggleLamp,
  isMobile,
  frameImages,
  framePositions,
}: {
  activeStation: StudioStation;
  onSelectStation: (s: StudioStation) => void;
  onSelectProject: (p: ProjectItem) => void;
  lampOn: boolean;
  onToggleLamp: () => void;
  isMobile: boolean;
  frameImages: string[];
  framePositions: [number, number, number][];
}) {
  const orbRef = useRef<THREE.Mesh>(null);
  const ropeRef = useRef<THREE.Group>(null);
  const ropePullRef = useRef(0);
  const [ropeHovered, setRopeHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = ropeHovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [ropeHovered]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (orbRef.current) {
      orbRef.current.rotation.y = t * 0.55;
      orbRef.current.rotation.x = t * 0.3;
    }
    if (ropeRef.current) {
      ropePullRef.current = THREE.MathUtils.lerp(ropePullRef.current, 0, Math.min(1, delta * 10));
      ropeRef.current.position.y = -ropePullRef.current;
    }
  });

  return (
    <group>
      {/* Floor (Dark Gaming Matte Wood in Dark Mode, Warm Oak in Light Mode) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial
          color={lampOn ? "#c8a27c" : "#12131c"}
          roughness={0.6}
          metalness={0.15}
        />
      </mesh>

      {/* Wood Plank Seams */}
      {[-3.2, -2.2, -1.2, -0.2, 0.8, 1.8, 2.8].map((z, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, z]}>
          <planeGeometry args={[12, 0.02]} />
          <meshBasicMaterial
            color={lampOn ? "#8c6747" : "#07080d"}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}

      {/* Back Wall & Left Wall (Cyber Gaming Slate in Dark Mode, Bright Studio in Light Mode) */}
      <mesh position={[0, 2.3, -2.1]} receiveShadow>
        <planeGeometry args={[12, 4.6]} />
        <meshStandardMaterial color={lampOn ? "#e2e8f0" : "#090d1a"} roughness={0.85} />
      </mesh>
      <mesh position={[-3.6, 2.3, 0.4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[5.6, 4.6]} />
        <meshStandardMaterial color={lampOn ? "#cbd5e1" : "#070a15"} roughness={0.85} />
      </mesh>

      {/* Glowing Baseboard & Ceiling Accent RGB Strips */}
      <mesh position={[0, 0.03, -2.07]}>
        <boxGeometry args={[11.6, 0.055, 0.04]} />
        <meshBasicMaterial color="#06B6D4" />
      </mesh>
      <mesh position={[-3.57, 0.03, 0.4]}>
        <boxGeometry args={[0.04, 0.055, 5.4]} />
        <meshBasicMaterial color="#A855F7" />
      </mesh>
      <mesh position={[0.75, 0.92, -2.06]}>
        <boxGeometry args={[3.1, 0.035, 0.03]} />
        <meshBasicMaterial color="#818cf8" />
      </mesh>

      {/* === LEFT WALL: NANOLEAF HEXAGON RGB LIGHT PANELS === */}
      <group position={[-3.56, 2.05, 0.45]} rotation={[0, Math.PI / 2, 0]}>
        {[
          { pos: [-0.42, 0.36, 0] as [number, number, number], color: "#06B6D4" },
          { pos: [0, 0.36, 0] as [number, number, number], color: "#6366F1" },
          { pos: [0.42, 0.36, 0] as [number, number, number], color: "#A855F7" },
          { pos: [-0.21, 0, 0] as [number, number, number], color: "#EC4899" },
          { pos: [0.21, 0, 0] as [number, number, number], color: "#22D3EE" },
          { pos: [0.63, 0, 0] as [number, number, number], color: "#8B5CF6" },
          { pos: [0, -0.36, 0] as [number, number, number], color: "#38BDF8" },
          { pos: [0.42, -0.36, 0] as [number, number, number], color: "#F43F5E" },
        ].map((tile, i) => (
          <mesh key={i} position={tile.pos} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.03, 6]} />
            <meshStandardMaterial
              color={tile.color}
              emissive={tile.color}
              emissiveIntensity={lampOn ? 0.45 : 1.15}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* === RIGHT BACK WALL: INTERACTIVE 3D TIC-TAC-TOE GAME === */}
      <TicTacToeWallGame lampOn={lampOn} />

      {/* === LEFT INTERACTIVE BOOKSHELF === */}
      <group position={[-2.5, 0, -1.25]}>
        {/* Frame */}
        <mesh position={[-0.78, 1.25, 0]}>
          <boxGeometry args={[0.08, 2.5, 0.65]} />
          <meshStandardMaterial
            color={lampOn ? "#cbd5e1" : "#1e293b"}
            roughness={0.45}
            metalness={0.25}
          />
        </mesh>
        <mesh position={[0.78, 1.25, 0]}>
          <boxGeometry args={[0.08, 2.5, 0.65]} />
          <meshStandardMaterial
            color={lampOn ? "#cbd5e1" : "#1e293b"}
            roughness={0.45}
            metalness={0.25}
          />
        </mesh>
        {/* 4 Shelves */}
        {[0.12, 0.72, 1.38, 2.08].map((y, idx) => (
          <RoundedBox key={idx} args={[1.64, 0.07, 0.66]} radius={0.015} position={[0, y, 0]}>
            <meshStandardMaterial
              color={lampOn ? "#f1f5f9" : "#2b2640"}
              roughness={0.4}
              metalness={0.2}
            />
          </RoundedBox>
        ))}

        {/* Top Social Cubes: Mail, GitHub, LinkedIn, CV */}
        <SocialCube
          icon={<Mail size={26} strokeWidth={2.2} />}
          title="Contact / Mail"
          position={[-0.57, 2.3, 0]}
          color="#06B6D4"
          onClick={() => onSelectStation("contact")}
        />
        <SocialCube
          icon={<Github size={26} strokeWidth={2.2} />}
          title="GitHub Profile"
          position={[-0.19, 2.3, 0]}
          color="#6366F1"
          onClick={() => window.open(PERSONAL_INFO.github, "_blank", "noopener,noreferrer")}
        />
        <SocialCube
          icon={<Linkedin size={26} strokeWidth={2.2} />}
          title="LinkedIn Profile"
          position={[0.19, 2.3, 0]}
          color="#0EA5E9"
          onClick={() => window.open(PERSONAL_INFO.linkedin, "_blank", "noopener,noreferrer")}
        />
        <SocialCube
          icon={<FileDown size={26} strokeWidth={2.2} />}
          title="Download CV"
          position={[0.57, 2.3, 0]}
          color="#A855F7"
          onClick={() => {
            const a = document.createElement("a");
            a.href = PERSONAL_INFO.cvPath;
            a.download = "MD_Sadmanur_Islam_Shishir_CV.pdf";
            a.click();
          }}
        />

        {/* Shelf 2: ABOUT */}
        <InteractiveShelfLabel
          label="about"
          position={[0.22, 1.72, 0.1]}
          color="#fb7185"
          lightColor="#be123c"
          lampOn={lampOn}
          active={activeStation === "about"}
          onClick={() => onSelectStation("about")}
        />
        <group
          position={[-0.42, 1.66, 0.05]}
          rotation={[0, 0.2, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectStation("about");
          }}
        >
          <RoundedBox args={[0.48, 0.34, 0.04]} radius={0.02}>
            <meshStandardMaterial color="#1e293b" emissive="#f43f5e" emissiveIntensity={0.6} />
          </RoundedBox>
          <Html transform position={[0, 0, 0.035]} distanceFactor={1.45} center>
            <button
              type="button"
              aria-label="About Me"
              onClick={(e) => {
                e.stopPropagation();
                onSelectStation("about");
              }}
              className="flex items-center justify-center text-white"
            >
              <User size={26} strokeWidth={2.2} />
            </button>
          </Html>
        </group>

        {/* Shelf 3: WORKS (Projects) */}
        <InteractiveShelfLabel
          label="works"
          position={[-0.26, 1.05, 0.1]}
          color="#22d3ee"
          lightColor="#0e7490"
          lampOn={lampOn}
          active={activeStation === "projects"}
          onClick={() => onSelectStation("projects")}
        />
        <group
          position={[0.4, 1.04, 0.05]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectStation("projects");
          }}
        >
          <mesh>
            <torusGeometry args={[0.21, 0.022, 16, 48]} />
            <meshBasicMaterial color={lampOn ? "#0e7490" : "#22d3ee"} />
          </mesh>
          <Html transform position={[0, 0, 0.025]} distanceFactor={1.45} center>
            <button
              type="button"
              aria-label="Works / Projects"
              onClick={(e) => {
                e.stopPropagation();
                onSelectStation("projects");
              }}
              className={`flex items-center justify-center ${
                lampOn ? "text-[#0e7490]" : "text-[#22d3ee]"
              }`}
            >
              <FolderKanban size={24} strokeWidth={2.2} />
            </button>
          </Html>
        </group>

        {/* Shelf 4: SKILLS */}
        <InteractiveShelfLabel
          label="skills"
          position={[0.25, 0.42, 0.1]}
          color="#c084fc"
          lightColor="#6d28d9"
          lampOn={lampOn}
          active={activeStation === "skills"}
          onClick={() => onSelectStation("skills")}
        />
        <group
          position={[-0.42, 0.39, 0.05]}
          rotation={[0, 0.15, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectStation("skills");
          }}
        >
          <RoundedBox args={[0.48, 0.32, 0.04]} radius={0.02}>
            <meshStandardMaterial color="#1e293b" emissive="#A855F7" emissiveIntensity={0.65} />
          </RoundedBox>
          <Html transform position={[0, 0, 0.035]} distanceFactor={1.45} center>
            <button
              type="button"
              aria-label="Skills"
              onClick={(e) => {
                e.stopPropagation();
                onSelectStation("skills");
              }}
              className="flex items-center justify-center text-white"
            >
              <Cpu size={26} strokeWidth={2.2} />
            </button>
          </Html>
        </group>
      </group>

      {/* === CENTER GAMING DESK & BATTLE STATION === */}
      <group position={[0.75, 0, -1.1]}>
        {/* Gaming Floor Rug with Neon Trim */}
        <group position={[0, 0.012, 0.45]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.9, 2.05]} />
            <meshStandardMaterial color={lampOn ? "#cbd5e1" : "#111629"} roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.002, 1.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.9, 0.035]} />
            <meshBasicMaterial color="#06B6D4" />
          </mesh>
          <mesh position={[0, 0.002, -1.02]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.9, 0.035]} />
            <meshBasicMaterial color="#A855F7" />
          </mesh>
        </group>

        {/* Carbon-Black Gaming Desk Top + RGB Edge Trim */}
        <RoundedBox args={[2.95, 0.09, 1.18]} radius={0.025} position={[0, 0.86, 0]}>
          <meshStandardMaterial
            color={lampOn ? "#334155" : "#111827"}
            roughness={0.35}
            metalness={0.35}
          />
        </RoundedBox>
        <mesh position={[0, 0.86, 0.595]}>
          <boxGeometry args={[2.92, 0.025, 0.015]} />
          <meshBasicMaterial color="#06B6D4" />
        </mesh>
        <mesh position={[-1.48, 0.86, 0]}>
          <boxGeometry args={[0.015, 0.025, 1.16]} />
          <meshBasicMaterial color="#A855F7" />
        </mesh>
        <mesh position={[1.48, 0.86, 0]}>
          <boxGeometry args={[0.015, 0.025, 1.16]} />
          <meshBasicMaterial color="#EC4899" />
        </mesh>

        {/* Desk Legs & Drawer Unit */}
        <mesh position={[-1.34, 0.42, 0]}>
          <boxGeometry args={[0.08, 0.84, 1.0]} />
          <meshStandardMaterial
            color={lampOn ? "#64748b" : "#0f172a"}
            metalness={0.6}
            roughness={0.35}
          />
        </mesh>
        <RoundedBox args={[0.62, 0.82, 1.02]} radius={0.02} position={[1.1, 0.41, 0]}>
          <meshStandardMaterial
            color={lampOn ? "#cbd5e1" : "#161f33"}
            roughness={0.45}
            metalness={0.3}
          />
        </RoundedBox>

        {/* Framed Wall Displays behind Monitor (Dynamic from /public/images/frames + Random Frame Color) */}
        {frameImages.length > 0 && (
          <Suspense fallback={null}>
            <WallPortraitFrames
              activeStation={activeStation}
              onSelectStation={onSelectStation}
              frameImages={frameImages}
              framePositions={framePositions}
            />
          </Suspense>
        )}

        {/* Ultrawide Monitor */}
        <group position={[0, 1.42, -0.25]}>
          <mesh position={[0, -0.35, -0.05]}>
            <boxGeometry args={[0.14, 0.36, 0.08]} />
            <meshStandardMaterial color="#475569" metalness={0.8} />
          </mesh>
          <RoundedBox args={[1.6, 0.88, 0.05]} radius={0.02}>
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
          </RoundedBox>
          {/* Screen Background */}
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.48, 0.76]} />
            <meshStandardMaterial
              color="#0b1020"
              emissive="#4f46e5"
              emissiveIntensity={0.2}
              roughness={0.15}
            />
          </mesh>

          {/* Active Page Rendered Inside the Monitor Screen */}
          <MonitorScreenContent
            station={activeStation}
            onSelectStation={onSelectStation}
            onSelectProject={onSelectProject}
            lampOn={lampOn}
            isMobile={isMobile}
          />
        </group>

        {/* XL RGB Mousepad */}
        <RoundedBox args={[1.18, 0.012, 0.44]} radius={0.004} position={[0.04, 0.909, 0.24]}>
          <meshStandardMaterial
            color="#0f172a"
            emissive="#6366F1"
            emissiveIntensity={0.22}
            roughness={0.85}
          />
        </RoundedBox>

        {/* Mechanical RGB Keyboard & Gaming Mouse */}
        <RoundedBox args={[0.64, 0.026, 0.22]} radius={0.01} position={[-0.08, 0.928, 0.24]}>
          <meshStandardMaterial color="#0f172a" emissive="#06B6D4" emissiveIntensity={0.75} />
        </RoundedBox>
        <RoundedBox args={[0.095, 0.032, 0.15]} radius={0.015} position={[0.42, 0.93, 0.24]}>
          <meshStandardMaterial color="#1e293b" emissive="#EC4899" emissiveIntensity={0.75} />
        </RoundedBox>

        {/* Dual RGB Gaming Speakers */}
        {[-0.92, 0.92].map((x, idx) => (
          <group key={x} position={[x, 1.01, -0.18]} rotation={[0, idx === 0 ? 0.22 : -0.22, 0]}>
            <RoundedBox args={[0.14, 0.22, 0.14]} radius={0.015}>
              <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.35} />
            </RoundedBox>
            <mesh position={[0, 0.03, 0.072]}>
              <torusGeometry args={[0.042, 0.008, 12, 24]} />
              <meshBasicMaterial color={idx === 0 ? "#06B6D4" : "#A855F7"} />
            </mesh>
            <mesh position={[0, -0.05, 0.072]}>
              <torusGeometry args={[0.025, 0.006, 12, 24]} />
              <meshBasicMaterial color="#EC4899" />
            </mesh>
          </group>
        ))}

        {/* RGB Headset Stand + Gaming Headphones (Left of Desk) */}
        <group position={[-1.22, 0.905, 0.04]}>
          <mesh position={[0, 0.012, 0]}>
            <cylinderGeometry args={[0.08, 0.09, 0.024, 24]} />
            <meshStandardMaterial color="#111827" emissive="#06B6D4" emissiveIntensity={0.55} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.32, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.8} />
          </mesh>
          {/* Headband */}
          <mesh position={[0, 0.32, 0]}>
            <torusGeometry args={[0.085, 0.016, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#0f172a" emissive="#A855F7" emissiveIntensity={0.4} />
          </mesh>
          {/* Earcups */}
          {[-0.085, 0.085].map((ex, i) => (
            <mesh key={i} position={[ex, 0.27, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.032, 16]} />
              <meshStandardMaterial color="#1e293b" emissive="#06B6D4" emissiveIntensity={0.65} />
            </mesh>
          ))}
        </group>

        {/* Showcase Tempered-Glass RGB Gaming PC Tower (On Right Side of Desk) */}
        <group position={[1.22, 1.21, -0.04]}>
          <RoundedBox args={[0.28, 0.6, 0.52]} radius={0.02}>
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.25} />
          </RoundedBox>
          {/* Front RGB Mesh & Glass Side Glow */}
          <mesh position={[0, 0, 0.265]}>
            <planeGeometry args={[0.22, 0.5]} />
            <meshBasicMaterial color="#06B6D4" transparent opacity={0.45} />
          </mesh>
          <mesh position={[-0.142, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.42, 0.48]} />
            <meshStandardMaterial
              color="#020617"
              emissive="#6366F1"
              emissiveIntensity={0.3}
              roughness={0.1}
              metalness={0.9}
            />
          </mesh>
          {/* 3 Glowing RGB Cooling Fans */}
          {[0.17, 0, -0.17].map((fy, fi) => (
            <mesh key={fi} position={[0, fy, 0.268]}>
              <torusGeometry args={[0.065, 0.01, 12, 24]} />
              <meshBasicMaterial color={fi === 0 ? "#06B6D4" : fi === 1 ? "#A855F7" : "#EC4899"} />
            </mesh>
          ))}
        </group>

        {/* Racing-Style RGB Gaming Chair */}
        <group position={[-0.05, 0, 0.88]} rotation={[0, 0.16, 0]}>
          {/* 5-Star Base & Gas Lift */}
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.3, 0.32, 0.04, 5]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <cylinderGeometry args={[0.038, 0.042, 0.4, 12]} />
            <meshStandardMaterial color="#475569" metalness={0.8} />
          </mesh>
          {/* Contoured Seat Cushion */}
          <RoundedBox args={[0.52, 0.09, 0.5]} radius={0.03} position={[0, 0.46, 0]}>
            <meshStandardMaterial color="#0f172a" roughness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0.46, 0.252]}>
            <boxGeometry args={[0.42, 0.02, 0.01]} />
            <meshBasicMaterial color="#06B6D4" />
          </mesh>
          {/* Armrests */}
          {[-0.29, 0.29].map((ax, i) => (
            <group key={i} position={[ax, 0.56, 0]}>
              <mesh position={[0, -0.05, 0]}>
                <boxGeometry args={[0.04, 0.12, 0.04]} />
                <meshStandardMaterial color="#334155" metalness={0.6} />
              </mesh>
              <RoundedBox args={[0.07, 0.035, 0.26]} radius={0.01} position={[0, 0.02, 0.02]}>
                <meshStandardMaterial color="#1e293b" roughness={0.5} />
              </RoundedBox>
            </group>
          ))}
          {/* High Racing Backrest */}
          <RoundedBox args={[0.48, 0.78, 0.09]} radius={0.035} position={[0, 0.86, 0.22]} rotation={[-0.08, 0, 0]}>
            <meshStandardMaterial color="#0f172a" roughness={0.55} />
          </RoundedBox>
          {/* Neon Shoulder/Side Accent Strips on Backrest */}
          {[-0.22, 0.22].map((bx, i) => (
            <mesh key={i} position={[bx, 0.86, 0.17]} rotation={[-0.08, 0, 0]}>
              <boxGeometry args={[0.025, 0.66, 0.015]} />
              <meshBasicMaterial color={i === 0 ? "#06B6D4" : "#A855F7"} />
            </mesh>
          ))}
          {/* Headrest Pillow */}
          <RoundedBox args={[0.26, 0.14, 0.06]} radius={0.03} position={[0, 1.15, 0.15]}>
            <meshStandardMaterial color="#1e293b" emissive="#6366F1" emissiveIntensity={0.25} />
          </RoundedBox>
        </group>
      </group>

      {/* === RIGHT REALISTIC PULL-ROPE LAMP === */}
      <group position={[3.15, 0, -0.85]}>
        {/* Wooden Circular Base */}
        <mesh position={[0, 0.045, 0]}>
          <cylinderGeometry args={[0.28, 0.3, 0.09, 32]} />
          <meshStandardMaterial color="#b07d4f" roughness={0.5} metalness={0.1} />
        </mesh>
        {/* Wooden Stand Pole */}
        <mesh position={[0, 0.92, 0]}>
          <cylinderGeometry args={[0.036, 0.042, 1.72, 20]} />
          <meshStandardMaterial color="#c28e5c" roughness={0.45} metalness={0.1} />
        </mesh>

        {/* Tapered Drum Lampshade */}
        <group position={[0, 1.92, 0]}>
          {/* Outer Fabric Shade */}
          <mesh>
            <cylinderGeometry args={[0.24, 0.42, 0.46, 36, 1, true]} />
            <meshStandardMaterial
              color={lampOn ? "#ffffff" : "#94a3b8"}
              emissive={lampOn ? "#fef3c7" : "#1e293b"}
              emissiveIntensity={lampOn ? 0.55 : 0.12}
              roughness={0.7}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Top & Bottom Shade Trim Rings */}
          <mesh position={[0, 0.23, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.24, 0.01, 12, 36]} />
            <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.23, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.012, 12, 36]} />
            <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.3} />
          </mesh>

          {/* Inner Glowing Bulb */}
          <mesh position={[0, -0.02, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color={lampOn ? "#fef08a" : "#64748b"}
              emissive={lampOn ? "#fde047" : "#000000"}
              emissiveIntensity={lampOn ? 2.8 : 0}
            />
          </mesh>

          {/* Interactive Pull-Cord Rope + Bead */}
          <group
            ref={ropeRef}
            position={[0.22, -0.22, 0.06]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setRopeHovered(true);
            }}
            onPointerOut={() => setRopeHovered(false)}
            onClick={(e) => {
              e.stopPropagation();
              ropePullRef.current = 0.14;
              onToggleLamp();
            }}
          >
            {/* Invisible generous hit target for easy pulling/clicking */}
            <mesh position={[0, -0.22, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.5, 8]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
            {/* Visible Rope Cord */}
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.4, 10]} />
              <meshStandardMaterial color={ropeHovered ? "#22d3ee" : "#64748b"} />
            </mesh>
            {/* Pull Ball / Bead */}
            <mesh position={[0, -0.41, 0]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial
                color={ropeHovered ? "#22d3ee" : "#475569"}
                emissive={ropeHovered ? "#22d3ee" : "#000000"}
                emissiveIntensity={ropeHovered ? 0.8 : 0}
                metalness={0.5}
                roughness={0.3}
              />
            </mesh>
          </group>
        </group>

        {/* Lamp Light Source */}
        <pointLight
          position={[0, 1.85, 0.2]}
          intensity={lampOn ? 5.0 : 0}
          distance={14}
          color="#fef3c7"
        />

        {/* Floating Education Orb (Positioned cleanly beside lamp) */}
        <Float speed={1.8} floatIntensity={0.3}>
          <mesh
            ref={orbRef}
            position={[0.62, 1.25, 0.3]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation("education");
            }}
          >
            <icosahedronGeometry args={[0.2, 1]} />
            <meshStandardMaterial
              color={lampOn ? "#6d28d9" : "#c084fc"}
              emissive={lampOn ? "#5b21b6" : "#A855F7"}
              emissiveIntensity={lampOn ? 0.35 : 0.95}
              wireframe
            />
          </mesh>
        </Float>
      </group>
    </group>
  );
}

const MOBILE_NAV_ITEMS: {
  id: StudioStation;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: "home", label: "Room", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "projects", label: "Works", icon: FolderKanban },
  { id: "experience", label: "Work", icon: Briefcase },
  { id: "education", label: "Edu", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];

export function PortfolioWorld3D({
  activeStation,
  onSelectStation,
  onSelectProject,
  hasModalOpen,
  frameImages = [],
}: {
  activeStation: StudioStation;
  onSelectStation: (s: StudioStation) => void;
  onSelectProject: (p: ProjectItem) => void;
  hasModalOpen: boolean;
  frameImages?: string[];
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const transitioningRef = useRef(false);
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });
  const [lampOn, setLampOn] = useState(false);
  const framePositions = useMemo(() => getWallFramePositions(frameImages.length), [frameImages.length]);

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    window.addEventListener("orientationchange", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("orientationchange", updateViewport);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", lampOn);
  }, [lampOn]);

  const isMobile = viewport.width < 768;
  const aspect = viewport.width / Math.max(1, viewport.height);
  const isPortrait = aspect < 0.95;
  const fov = isPortrait ? 58 : isMobile ? 52 : 44;
  const initialCamera = useMemo(() => getCameraPreset("home", aspect), [aspect]);

  const isMonitorPage =
    activeStation === "about" ||
    activeStation === "skills" ||
    activeStation === "experience" ||
    activeStation === "education" ||
    activeStation === "projects" ||
    activeStation === "contact";

  return (
    <div className={`fixed inset-0 z-0 transition-colors duration-300 ${lampOn ? "bg-[#e2e8f0]" : "bg-[#050816]"}`}>
      <Canvas
        shadows={!isMobile}
        camera={{ position: initialCamera.pos, fov }}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onPointerMissed={() => {
          if (activeStation !== "home" && !hasModalOpen) {
            onSelectStation("home");
          }
        }}
      >
        <color attach="background" args={[lampOn ? "#e2e8f0" : "#050816"]} />
        <fog attach="fog" args={[lampOn ? "#e2e8f0" : "#050816", 11, 24]} />

        {/* Dark Mode (Lamp OFF) vs Light Mode (Lamp ON) */}
        <ambientLight intensity={lampOn ? 1.85 : 0.75} />
        <directionalLight position={[4, 6, 5]} intensity={lampOn ? 2.2 : 1.1} color="#ffffff" />
        <pointLight
          position={[-2.2, 2.4, 0.6]}
          intensity={lampOn ? 1.8 : 2.6}
          color="#c084fc"
          distance={10}
        />
        <pointLight
          position={[1.0, 2.3, 1.0]}
          intensity={lampOn ? 1.8 : 2.4}
          color="#22d3ee"
          distance={10}
        />
        <pointLight
          position={[2.6, 2.2, -0.3]}
          intensity={lampOn ? 2.0 : 1.2}
          color="#818cf8"
          distance={9}
        />

        <group
          onClick={() => {
            if (activeStation !== "home" && !hasModalOpen) {
              onSelectStation("home");
            }
          }}
        >
          <StudioRoom
            activeStation={activeStation}
            onSelectStation={onSelectStation}
            onSelectProject={onSelectProject}
            lampOn={lampOn}
            onToggleLamp={() => setLampOn((prev) => !prev)}
            isMobile={isMobile}
            frameImages={frameImages}
            framePositions={framePositions}
          />
        </group>

        <Sparkles
          count={isMobile ? 30 : 65}
          scale={[8, 4, 6]}
          size={1.5}
          speed={0.22}
          opacity={0.4}
          color="#22d3ee"
        />

        <CameraRig
          station={activeStation}
          aspect={aspect}
          fov={fov}
          framePositions={framePositions}
          controlsRef={controlsRef}
          transitioningRef={transitioningRef}
        />

        <KeyboardPanRig
          controlsRef={controlsRef}
          transitioningRef={transitioningRef}
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          enablePan
          enableZoom
          enableRotate
          zoomToCursor={!isMobile}
          screenSpacePanning
          panSpeed={isMobile ? 0.9 : 1.2}
          minDistance={0.9}
          maxDistance={isPortrait ? 16 : 9.5}
          minPolarAngle={0.35}
          maxPolarAngle={Math.PI / 2 - 0.06}
          minAzimuthAngle={-Math.PI / 2.2}
          maxAzimuthAngle={Math.PI / 2.2}
          onStart={() => {
            transitioningRef.current = false;
          }}
        />
      </Canvas>

      {/* Mobile Top-Left Lamp & Room Indicator */}
      {isMobile && !isMonitorPage && (
        <div className="fixed left-3 top-3 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLampOn((prev) => !prev)}
            aria-label={lampOn ? "Turn off studio lamp" : "Turn on studio lamp"}
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold text-[var(--text-main)] shadow-lg backdrop-blur-md"
          >
            {lampOn ? (
              <Sun size={14} className="text-amber-500" />
            ) : (
              <Moon size={14} className="text-[#06B6D4]" />
            )}
            <span>{lampOn ? "Light" : "Dark"}</span>
          </button>
          {activeStation !== "home" && (
            <button
              type="button"
              onClick={() => onSelectStation("home")}
              className="glass-panel inline-flex items-center gap-1 rounded-full px-3 py-2 text-[11px] font-semibold text-[#06B6D4] shadow-lg backdrop-blur-md"
            >
              ← Room
            </button>
          )}
        </div>
      )}

      {/* Mobile Quick-Navigation Dock for 3D Studio */}
      {isMobile && !isMonitorPage && (
        <nav
          aria-label="3D Studio Navigation"
          className="fixed bottom-3 left-3 right-3 z-30 flex items-center justify-between gap-1 overflow-x-auto rounded-2xl border border-white/15 bg-[#050816]/85 p-1.5 shadow-[0_12px_35px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {MOBILE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeStation === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectStation(item.id)}
                className={`flex min-w-[46px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-[10px] font-semibold transition ${
                  active
                    ? "bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-md"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Mobile Responsive OS Sheet (Preserves 3D Camera Zoom Behind) */}
      {isMobile && isMonitorPage && (
        <div
          className={`fixed inset-x-2 bottom-2 top-14 z-30 flex flex-col overflow-hidden rounded-2xl border shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-colors duration-300 ${
            lampOn
              ? "border-indigo-300 bg-white/95 text-slate-900"
              : "border-[#06B6D4]/40 bg-[#050816]/95 text-[#F8FAFC]"
          }`}
        >
          {/* Mobile OS Top Bar */}
          <div
            className={`flex shrink-0 items-center justify-between border-b px-3 py-2.5 ${
              lampOn ? "border-slate-200 bg-slate-100" : "border-white/10 bg-[#0B1020]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span
                className={`ml-1 font-display text-[11px] font-bold uppercase tracking-widest ${
                  lampOn ? "text-indigo-600" : "text-[#06B6D4]"
                }`}
              >
                SHISHIR.OS // {activeStation.toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectStation("home")}
              aria-label="Back to 3D Room"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                lampOn
                  ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                  : "border-[#06B6D4]/50 bg-[#06B6D4]/15 text-[#06B6D4]"
              }`}
            >
              <X size={13} />
              3D Room
            </button>
          </div>

          {/* Scrollable Station Tabs */}
          <div
            className={`flex shrink-0 items-center gap-1.5 overflow-x-auto border-b px-3 py-2 ${
              lampOn ? "border-slate-200 bg-slate-50" : "border-white/10 bg-[#080d1a]"
            }`}
          >
            {(
              [
                "about",
                "skills",
                "experience",
                "education",
                "projects",
                "contact",
              ] as StudioStation[]
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectStation(tab)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  activeStation === tab
                    ? "bg-[#6366F1] text-white"
                    : lampOn
                      ? "text-slate-600 hover:bg-slate-200"
                      : "text-[#94A3B8] hover:bg-white/10 hover:text-white"
                }`}
              >
                {tab === "projects" ? "works" : tab}
              </button>
            ))}
          </div>

          {/* Native Touch-Scrollable Section Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-2 py-2 [&>section]:py-6">
            {activeStation === "about" && <AboutSection />}
            {activeStation === "skills" && <SkillsSection />}
            {activeStation === "experience" && <JourneySection mode="experience" inMonitor />}
            {activeStation === "education" && <JourneySection mode="education" inMonitor />}
            {activeStation === "projects" && <ProjectsSection onSelectProject={onSelectProject} />}
            {activeStation === "contact" && <ContactSection />}
          </div>
        </div>
      )}
    </div>
  );
}
