"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ADDITIONAL_KNOWLEDGE, SKILL_CATEGORIES } from "@/data/portfolio";
import { TechLogo } from "@/components/ui/TechLogo";

const SkillsGlobeScene = dynamic(
  () => import("@/components/three/SkillsGlobeScene").then((m) => m.SkillsGlobeScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center rounded-3xl border border-white/10 bg-[#0B1020]/50 text-sm text-[#94A3B8] sm:h-[420px]">
        Loading 3D Technology Globe...
      </div>
    ),
  }
);

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredTech, setHoveredTech] = useState<{ name: string; description: string } | null>(null);

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#06B6D4]">
              02 / TECHNICAL ARSENAL
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
              Interactive <span className="text-gradient">3D Tech Universe</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeCategory === "all"
                  ? "bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-lg"
                  : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeCategory === cat.id
                    ? "bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-lg"
                    : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Globe + Hover Readout */}
        <div className="mb-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SkillsGlobeScene
              activeCategory={activeCategory}
              onSelectCategory={(id) => setActiveCategory(id)}
            />
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="glass-panel rounded-2xl border border-[#06B6D4]/30 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
                {hoveredTech ? "Technology Details" : "Explore Stack"}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-main)]">
                {hoveredTech ? hoveredTech.name : "Hover any technology card below"}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {hoveredTech
                  ? hoveredTech.description
                  : "Select a category above or click a 3D node on the globe to focus on Frontend, Backend, Programming Languages, Databases, or Development Tools."}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {ADDITIONAL_KNOWLEDGE.map((item) => (
                <div
                  key={item.title}
                  className="glass-panel rounded-2xl p-4 transition hover:border-[#A855F7]/50"
                >
                  <p className="font-display text-sm font-bold text-[var(--text-main)]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Categorized Tech Grid */}
        <div className="space-y-8">
          {visibleCategories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-3xl p-4 sm:p-6"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-main)]">
                    {category.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{category.subtitle}</p>
                </div>
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: `${category.accent}22`, color: category.accent }}
                >
                  {category.items.length} Technologies
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    onMouseEnter={() =>
                      setHoveredTech({ name: tech.name, description: tech.description })
                    }
                    onFocus={() =>
                      setHoveredTech({ name: tech.name, description: tech.description })
                    }
                    tabIndex={0}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-[#06B6D4]/50 hover:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#050816]/80">
                      <TechLogo slug={tech.slug} name={tech.name} color={tech.color} size={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-[var(--text-main)]">
                        {tech.name}
                      </p>
                      <p className="truncate text-[11px] text-[var(--text-secondary)]">
                        {tech.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

