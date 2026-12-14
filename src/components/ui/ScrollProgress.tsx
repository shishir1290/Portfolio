"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setProgress(pct);
      setShowTop(window.scrollY > 450);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-[#6366F1] via-[#06B6D4] to-[#A855F7] transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-[#06B6D4]/40 bg-[#0B1020]/90 text-white shadow-[0_0_25px_rgba(6,182,212,0.35)] backdrop-blur-md transition hover:scale-110 hover:border-[#06B6D4]"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}

