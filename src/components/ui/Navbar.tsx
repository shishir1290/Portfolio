"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, Download } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 600) {
        setActive(offsets[0].id);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`glass-panel flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled ? "shadow-[0_10px_40px_rgba(5,8,22,0.55)]" : ""
          }`}
        >
          {/* SIS Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] via-[#06B6D4] to-[#A855F7] p-[1.5px] transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#050816] font-display text-sm font-bold tracking-wider text-white">
                {PERSONAL_INFO.initials}
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-bold tracking-wide">
                SHISHIR
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
                Full Stack Dev
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#6366F1]/80 to-[#06B6D4]/70 shadow-[0_0_20px_rgba(99,102,241,0.35)]" />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--text-main)] transition hover:border-[#06B6D4]/50 hover:bg-[#06B6D4]/10"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={PERSONAL_INFO.cvPath}
              download="MD_Sadmanur_Islam_Shishir_CV.pdf"
              className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] transition hover:scale-[1.03] sm:inline-flex"
            >
              <Download size={14} />
              CV
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--text-main)] lg:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="glass-panel mt-2 rounded-2xl p-4 lg:hidden">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#6366F1]/80 to-[#06B6D4]/70 text-white"
                          : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-main)]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={PERSONAL_INFO.cvPath}
              download="MD_Sadmanur_Islam_Shishir_CV.pdf"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Download size={16} />
              Download CV (PDF)
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

