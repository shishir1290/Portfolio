"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Layers } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import type { StudioStation } from "@/components/three/PortfolioWorld3D";
import { ProjectDetailsModal } from "@/components/ui/ProjectDetailsModal";
import { ClassicPortfolio } from "@/classic/ClassicPortfolio";

const PortfolioWorld3D = dynamic(
  () => import("@/components/three/PortfolioWorld3D").then((m) => m.PortfolioWorld3D),
  { ssr: false }
);

export function PortfolioExperience() {
  const [viewMode, setViewMode] = useState<"3d" | "classic">("3d");
  const [station, setStation] = useState<StudioStation>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  if (viewMode === "classic") {
    return (
      <div className="relative z-10">
        <ClassicPortfolio onSwitchTo3D={() => setViewMode("3d")} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Full-Viewport Interactive 3D Room (Personal info & pages render inside the 3D Monitor!) */}
      <PortfolioWorld3D
        activeStation={station}
        onSelectStation={setStation}
        onSelectProject={setSelectedProject}
        hasModalOpen={Boolean(selectedProject)}
      />

      {/* Single Floating Switch Button to Original Portfolio */}
      <div className="fixed right-5 top-5 z-40">
        <button
          type="button"
          onClick={() => setViewMode("classic")}
          className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-[var(--text-main)] shadow-[0_10px_30px_rgba(5,8,22,0.25)] backdrop-blur-md transition hover:scale-105 hover:border-[#06B6D4]/60"
        >
          <Layers size={14} className="text-[#06B6D4]" />
          Classic Portfolio
        </button>
      </div>

      {/* External Project Details Modal (Rendered Outside the 3D Monitor) */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
