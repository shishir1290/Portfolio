"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050816]"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6366F1] via-[#06B6D4] to-[#A855F7] p-[2px] shadow-[0_0_50px_rgba(99,102,241,0.45)]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#050816] font-display text-2xl font-bold tracking-widest text-white">
              {PERSONAL_INFO.initials}
            </div>
          </motion.div>
          <p className="mt-4 font-display text-xs uppercase tracking-[0.3em] text-[#94A3B8]">
            Initializing 3D Experience
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

