"use client";

import React from "react";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050816]/90 py-12 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] via-[#06B6D4] to-[#A855F7] p-[1.5px]">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#050816] font-display text-sm font-bold text-white">
                  {PERSONAL_INFO.initials}
                </div>
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs text-[#94A3B8]">{PERSONAL_INFO.subtitle}</p>
              </div>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <MapPin size={13} className="text-[#06B6D4]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-wrap justify-start gap-x-5 gap-y-2 md:justify-center">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[#94A3B8] transition hover:text-[#06B6D4]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Socials */}
          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#94A3B8] transition hover:border-[#6366F1] hover:text-white"
            >
              <Github size={18} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#94A3B8] transition hover:border-[#06B6D4] hover:text-white"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#94A3B8] transition hover:border-[#A855F7] hover:text-white"
            >
              <Mail size={18} />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              aria-label="Call Phone"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#94A3B8] transition hover:border-[#06B6D4] hover:text-white"
            >
              <Phone size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row">
          <p>© {year} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, React Three Fiber &amp; Three.js</p>
        </div>
      </div>
    </footer>
  );
}

