"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Sparkles, User, ChevronDown } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <HeroScene />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Typography & CTAs */}
        <div className="z-10 space-y-6 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#06B6D4]/30 bg-[#0B1020]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#06B6D4] backdrop-blur-md"
          >
            <Sparkles size={14} />
            Interactive 3D Developer Portfolio
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-2"
          >
            <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-[#94A3B8]">
              HELLO, I&apos;M
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block text-[var(--text-main)]">MD SADMANUR</span>
              <span className="text-gradient block">ISLAM SHISHIR</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="space-y-3"
          >
            <p className="inline-block rounded-lg border border-[#6366F1]/40 bg-[#6366F1]/10 px-3 py-1 font-display text-sm font-semibold tracking-widest text-[#A855F7]">
              FULL STACK DEVELOPER
            </p>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </p>
          </motion.div>

          {/* 4 Required CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#4F46E5] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(99,102,241,0.4)] transition hover:scale-[1.03]"
            >
              Explore My Work
              <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#06B6D4]/50 hover:bg-white/10"
            >
              <User size={16} className="text-[#06B6D4]" />
              About Me
            </a>
            <a
              href={PERSONAL_INFO.cvPath}
              download="MD_Sadmanur_Islam_Shishir_CV.pdf"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#A855F7]/60 hover:bg-[#A855F7]/10"
            >
              <Download size={16} className="text-[#A855F7]" />
              Download CV
            </a>
            <a
              href="#contact"
              className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[#6366F1]/60 hover:bg-[#6366F1]/10"
            >
              <Mail size={16} className="text-[#6366F1]" />
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Floating Glass Profile Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="z-10 flex justify-center lg:col-span-5"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#6366F1] via-[#06B6D4] to-[#A855F7] opacity-40 blur-2xl" />
            <div className="glass-panel neon-glow relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border-2 border-white/20 p-2 sm:h-88 sm:w-88">
              <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-[#0B1020] to-[#050816]">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="MD Sadmanur Islam Shishir - Full Stack Developer"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
            {/* Floating Badge */}
            <div className="glass-panel absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#06B6D4]/40 px-4 py-1.5 text-xs font-medium text-white shadow-lg">
              Pakiza Software Limited · Full Stack
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs uppercase tracking-widest text-[#94A3B8] transition hover:text-[#06B6D4]"
      >
        <span>Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}

