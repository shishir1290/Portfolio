"use client";

import React, { useEffect, useState } from "react";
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

export function PortfolioExperience({ frameImages = [] }: { frameImages?: string[] }) {
  const [viewMode, setViewMode] = useState<"3d" | "classic" | null>(null);
  const [station, setStation] = useState<StudioStation>("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    setViewMode(window.innerWidth < 768 ? "classic" : "3d");
  }, []);

  if (viewMode === null) {
    return <div className="min-h-screen w-full bg-[#050816]" />;
  }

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
        frameImages={frameImages}
      />

      {/* Single Floating Switch Button to Original Portfolio */}
      <div className="fixed right-3 top-3 z-40 sm:right-5 sm:top-5">
        <button
          type="button"
          onClick={() => setViewMode("classic")}
          className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold text-[var(--text-main)] shadow-[0_10px_30px_rgba(5,8,22,0.25)] backdrop-blur-md transition hover:scale-105 hover:border-[#06B6D4]/60 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <Layers size={14} className="text-[#06B6D4]" />
          <span>Classic Portfolio</span>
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
