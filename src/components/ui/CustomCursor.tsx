"use client";

import React, { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, [role='button']");
      setHovered(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
      style={{
        transform: `translate3d(${pos.x - (hovered ? 20 : 14)}px, ${pos.y - (hovered ? 20 : 14)}px, 0)`,
        transition: "transform 0.08s ease-out, width 0.2s ease, height 0.2s ease",
        width: hovered ? 40 : 28,
        height: hovered ? 40 : 28,
      }}
    >
      <div
        className={`h-full w-full rounded-full border transition-colors duration-200 ${
          hovered
            ? "border-[#06B6D4] bg-[#06B6D4]/15 shadow-[0_0_20px_rgba(6,182,212,0.45)]"
            : "border-[#6366F1]/70 bg-[#6366F1]/5"
        }`}
      />
    </div>
  );
}

