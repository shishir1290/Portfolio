"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Briefcase, GraduationCap, MapPin, ChevronDown, ChevronUp, Globe, Heart } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-12 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2 sm:mb-12">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-[#06B6D4]">
            01 / ABOUT ME
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
            Crafting Scalable <span className="text-gradient">Digital Systems</span>
          </h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3D Tilted Profile Glass Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-sm">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#6366F1]/40 via-[#06B6D4]/30 to-[#A855F7]/40 blur-xl transition duration-500 group-hover:opacity-90" />
              <div className="glass-panel relative overflow-hidden rounded-3xl p-4 transition-transform duration-500 group-hover:[transform:perspective(1000px)_rotateY(4deg)_rotateX(2deg)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#0B1020] to-[#050816]">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt="Portrait of MD Sadmanur Islam Shishir"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-[#06B6D4]" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span className="rounded-full bg-[#6366F1]/20 px-2.5 py-0.5 font-medium text-[#6366F1]">
                    Available
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Introduction & Interactive Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PERSONAL_INFO.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Summary Cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-panel rounded-2xl p-5 transition hover:border-[#6366F1]/50">
                <div className="mb-2 flex items-center gap-2 text-[#6366F1]">
                  <Briefcase size={18} />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-main)]">
                    Career Summary
                  </h3>
                </div>
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  Junior Executive / Full Stack Developer
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Pakiza Software Limited · September 2024 – Present
                </p>
              </div>

              <div className="glass-panel rounded-2xl p-5 transition hover:border-[#06B6D4]/50">
                <div className="mb-2 flex items-center gap-2 text-[#06B6D4]">
                  <GraduationCap size={18} />
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-main)]">
                    Education Summary
                  </h3>
                </div>
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  B.Sc. in Computer Science &amp; Engineering
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  AIUB (2020–2024) · Major: Software Engineering
                </p>
              </div>
            </div>

            {/* Actions: Download CV + Discover More */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.cvPath}
                download="MD_Sadmanur_Islam_Shishir_CV.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.35)] transition hover:scale-[1.03]"
              >
                <Download size={16} />
                Download CV
              </a>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#A855F7]/50"
              >
                {expanded ? "Show Less" : "Discover More"}
                {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
            </div>

            {/* Discover More Expandable Drawer */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="glass-panel mt-2 grid gap-4 rounded-2xl p-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#06B6D4]">
                        <Globe size={14} /> Languages
                      </p>
                      <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
                        {PERSONAL_INFO.bioExtended.languages.map((lang) => (
                          <li key={lang}>• {lang}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#A855F7]">
                        <Heart size={14} /> Interests
                      </p>
                      <ul className="space-y-1 text-sm text-[var(--text-secondary)]">
                        {PERSONAL_INFO.bioExtended.interests.map((interest) => (
                          <li key={interest}>• {interest}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

