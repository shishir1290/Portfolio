"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ExternalLink, GraduationCap, MapPin, Award } from "lucide-react";
import { EDUCATION_TIMELINE, EXPERIENCE_LIST } from "@/data/portfolio";

const JourneyScene = dynamic(
  () => import("@/components/three/JourneyScene").then((m) => m.JourneyScene),
  { ssr: false }
);

export function JourneySection({
  mode = "all",
  inMonitor = false,
}: {
  mode?: "all" | "experience" | "education";
  inMonitor?: boolean;
}) {
  const [activeId, setActiveId] = useState<string>(
    mode === "education" ? "aiub" : "pakiza"
  );

  const showExperience = mode === "all" || mode === "experience";
  const showEducation = mode === "all" || mode === "education";

  return (
    <section id="experience" className="relative py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#06B6D4]">
            {mode === "education"
              ? "ACADEMIC BACKGROUND"
              : mode === "experience"
                ? "WORK HISTORY"
                : "03 / CAREER & EDUCATION JOURNEY"}
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            {mode === "education" ? (
              <>
                Education <span className="text-gradient">Timeline</span>
              </>
            ) : mode === "experience" ? (
              <>
                Professional <span className="text-gradient">Experience</span>
              </>
            ) : (
              <>
                Experience &amp; <span className="text-gradient">Academic Timeline</span>
              </>
            )}
          </h2>
        </div>

        <div className={`grid gap-8 ${inMonitor ? "grid-cols-1" : "lg:grid-cols-12"}`}>
          {/* 3D Timeline Scene (only in full Scroll View to avoid nested WebGL inside monitor) */}
          {!inMonitor && (
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <JourneyScene activeId={activeId} onSelect={setActiveId} />
              </div>
            </div>
          )}

          {/* Content Column */}
          <div className={`space-y-6 ${inMonitor ? "" : "lg:col-span-7"}`}>
            {/* Professional Experience */}
            {showExperience &&
              EXPERIENCE_LIST.map((exp) => (
                <motion.div
                  key={exp.id}
                  onMouseEnter={() => setActiveId(exp.id)}
                  onClick={() => setActiveId(exp.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className={`glass-panel rounded-3xl p-4 transition duration-300 sm:p-6 ${
                    activeId === exp.id
                      ? "border-[#06B6D4]/60 shadow-[0_0_30px_rgba(6,182,212,0.18)]"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#06B6D4]/15 px-3 py-1 text-xs font-semibold text-[#06B6D4]">
                        <Briefcase size={13} />
                        Professional Experience
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-main)]">
                        {exp.position}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#6366F1] hover:underline"
                        >
                          {exp.company}
                          <ExternalLink size={13} />
                        </a>
                        <span className="flex items-center gap-1">
                          <MapPin size={13} /> {exp.location}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[var(--text-main)]">
                      <Calendar size={13} className="text-[#06B6D4]" />
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-[var(--text-main)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}

            {/* Education Timeline */}
            {showEducation && (
              <div id="education" className="scroll-mt-24 space-y-4">
                {mode === "all" && (
                  <div className="flex items-center gap-2 pt-2">
                    <GraduationCap size={20} className="text-[#A855F7]" />
                    <h3 className="font-display text-2xl font-bold text-[var(--text-main)]">
                      Education Milestones
                    </h3>
                  </div>
                )}

                <div className="relative space-y-4 border-l-2 border-[#6366F1]/40 pl-6">
                  {EDUCATION_TIMELINE.map((edu) => {
                    const isActive = activeId === edu.id;
                    return (
                      <motion.div
                        key={edu.id}
                        onMouseEnter={() => setActiveId(edu.id)}
                        onClick={() => setActiveId(edu.id)}
                        initial={{ opacity: 0, x: 14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className={`glass-panel relative cursor-pointer rounded-2xl p-5 transition duration-300 ${
                          isActive
                            ? "border-[#A855F7]/70 shadow-[0_0_25px_rgba(168,85,247,0.2)]"
                            : "hover:border-white/25"
                        }`}
                      >
                        <span
                          className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-[#050816] transition-transform duration-300"
                          style={{
                            backgroundColor: edu.accent,
                            transform: isActive ? "scale(1.25)" : "scale(1)",
                          }}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-semibold"
                            style={{ backgroundColor: `${edu.accent}22`, color: edu.accent }}
                          >
                            <Calendar size={12} />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/10 px-2.5 py-0.5 text-xs font-bold text-[#06B6D4]">
                            <Award size={12} />
                            {edu.result}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-display text-lg font-bold text-[var(--text-main)]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {edu.institution}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]">
                          <span>{edu.majorOrGroup}</span>
                          {edu.board && <span>• {edu.board}</span>}
                        </div>
                        {edu.note && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {edu.note}
                          </p>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
