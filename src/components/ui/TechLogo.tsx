"use client";

import React from "react";
import * as simpleIcons from "simple-icons";
import { Code2, Shield, FileSpreadsheet, Calculator } from "lucide-react";

interface TechLogoProps {
  slug?: string;
  name: string;
  color?: string;
  size?: number;
}

const SLUG_MAP: Record<string, string> = {
  html5: "siHtml5",
  css: "siCss",
  javascript: "siJavascript",
  typescript: "siTypescript",
  react: "siReact",
  nextdotjs: "siNextdotjs",
  tailwindcss: "siTailwindcss",
  nodedotjs: "siNodedotjs",
  nestjs: "siNestjs",
  php: "siPhp",
  dotnet: "siDotnet",
  webrtc: "siWebrtc",
  socketdotio: "siSocketdotio",
  c: "siC",
  cplusplus: "siCplusplus",
  csharp: "siSharp",
  go: "siGo",
  mysql: "siMysql",
  postgresql: "siPostgresql",
  mongodb: "siMongodb",
  visualstudio: "siVisualstudio",
  visualstudiocode: "siVisualstudiocode",
  git: "siGit",
  autodesk: "siAutodesk",
};

export function TechLogo({ slug, name, color = "#6366F1", size = 24 }: TechLogoProps) {
  if (slug && SLUG_MAP[slug]) {
    const iconKey = SLUG_MAP[slug] as keyof typeof simpleIcons;
    const icon = simpleIcons[iconKey] as { path?: string; hex?: string } | undefined;
    if (icon?.path) {
      return (
        <svg
          role="img"
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill={color === "#333333" ? "#06B6D4" : color}
          aria-label={name}
          className="shrink-0"
        >
          <path d={icon.path} />
        </svg>
      );
    }
  }

  const lower = name.toLowerCase();
  if (lower.includes("security")) {
    return <Shield size={size} style={{ color }} aria-label={name} />;
  }
  if (lower.includes("office")) {
    return <FileSpreadsheet size={size} style={{ color }} aria-label={name} />;
  }
  if (lower.includes("matlab")) {
    return <Calculator size={size} style={{ color }} aria-label={name} />;
  }
  return <Code2 size={size} style={{ color }} aria-label={name} />;
}

