"use client";

import React from "react";
import Navbar from "@/classic/components/Navbar";
import HeroSection from "@/classic/components/sections/HeroSection";
import AboutSection from "@/classic/components/sections/AboutSection";
import SkillsSection from "@/classic/components/sections/SkillsSection";
import ExperienceSection from "@/classic/components/sections/ExperienceSection";
import ProjectsSection from "@/classic/components/sections/ProjectsSection";
import ContactSection from "@/classic/components/sections/ContactSection";
import Footer from "@/classic/components/Footer";
import SmoothScroll from "@/classic/components/SmoothScroll";

export function ClassicPortfolio({ onSwitchTo3D }: { onSwitchTo3D?: () => void }) {
  return (
    <div
      className="min-h-screen bg-[#020817] text-[#e2e8f0]"
      style={{ fontFamily: "var(--font-syne), system-ui, sans-serif" }}
    >
      <SmoothScroll>
        <main className="relative min-h-screen">
          <Navbar onSwitchTo3D={onSwitchTo3D} />
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
          <Footer />
        </main>
      </SmoothScroll>
    </div>
  );
}
