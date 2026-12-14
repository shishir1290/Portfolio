"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Layers } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectDetailsModal } from "@/components/ui/ProjectDetailsModal";

const GROUPS = ["All", "Group Projects", "Personal Projects"] as const;

export function ProjectsSection({
  onSelectProject,
}: {
  onSelectProject?: (project: ProjectItem) => void;
}) {
  const [filter, setFilter] = useState<string>("All");
  const [internalSelected, setInternalSelected] = useState<ProjectItem | null>(null);

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.group === filter);

  const handleOpenDetails = (project: ProjectItem) => {
    if (onSelectProject) {
      onSelectProject(project);
    } else {
      setInternalSelected(project);
    }
  };

  return (
    <section id="projects" className="relative py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#22D3EE]">
              04 / SELECTED WORK
            </p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
              Portfolio <span className="text-gradient">Projects</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GROUPS.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setFilter(grp)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  filter === grp
                    ? "bg-gradient-to-r from-[#6366F1] to-[#06B6D4] text-white shadow-lg"
                    : "glass-panel text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-4 transition hover:border-[#22D3EE]/60 hover:shadow-[0_15px_45px_rgba(99,102,241,0.2)] sm:p-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                  <span
                    className="font-display font-bold"
                    style={{ color: project.accent }}
                  >
                    {project.number} · {project.category}
                  </span>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#CBD5E1]">
                    {project.status}
                  </span>
                </div>

                {/* Live Preview Thumbnail */}
                <div className="h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050816]">
                  {project.previewImage ? (
                    <img
                      src={project.previewImage}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#1e1b4b] p-4 text-center">
                      <span
                        className="font-display text-lg font-bold opacity-80"
                        style={{ color: project.accent }}
                      >
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-main)] transition group-hover:text-[#22D3EE]">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[var(--text-main)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => handleOpenDetails(project)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                >
                  <Layers size={14} />
                  View Details
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Live Site`}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-2.5 py-2 text-xs font-semibold text-[#22D3EE] transition hover:bg-[#06B6D4]/20"
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Source Code`}
                    className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-[var(--text-main)] transition hover:border-[#6366F1]"
                  >
                    <Github size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {!onSelectProject && (
        <ProjectDetailsModal
          project={internalSelected}
          onClose={() => setInternalSelected(null)}
        />
      )}
    </section>
  );
}
