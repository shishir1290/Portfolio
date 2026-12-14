"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectDetailsModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/20 bg-[#0B1020]/95 p-5 text-[#F8FAFC] shadow-[0_25px_80px_rgba(0,0,0,0.85)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={18} />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span
                className="font-display text-xs font-bold uppercase tracking-widest"
                style={{ color: project.accent }}
              >
                {project.number} · {project.group}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-[#CBD5E1]">
                {project.category}
              </span>
              <span className="rounded-full bg-[#06B6D4]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#22D3EE]">
                {project.status}
              </span>
            </div>

            <h3
              id="modal-project-title"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            {/* Live Preview Thumbnail */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-[#050816]">
              {project.previewImage ? (
                <img
                  src={project.previewImage}
                  alt={`${project.title} live preview`}
                  className="h-56 w-full object-cover object-top sm:h-64"
                />
              ) : (
                <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#1e1b4b] p-6 text-center">
                  <span
                    className="font-display text-2xl font-bold opacity-70 sm:text-3xl"
                    style={{ color: project.accent }}
                  >
                    {project.title}
                  </span>
                </div>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              {project.fullDescription}
            </p>

            <div className="mt-5">
              <p className="mb-2 font-display text-xs font-bold uppercase tracking-wider text-white">
                Key Highlights
              </p>
              <ul className="space-y-1.5 text-sm text-[#CBD5E1]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="shrink-0 text-[#22D3EE]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/15 pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  <ExternalLink size={16} />
                  Open Live Site
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#6366F1]"
                >
                  <Github size={16} />
                  Source Code
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

