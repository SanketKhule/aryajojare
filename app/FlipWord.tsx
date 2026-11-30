"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const roles = [
  "Data Analyst",
  "BI Storyteller",
  "Dashboard Designer",
  "Problem Solver",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function FlipWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((value) => (value + 1) % roles.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      aria-hidden="true"
      className="relative inline-block w-full max-w-[27rem]"
      style={{ perspective: 900 }}
    >
      <span className="absolute -top-2.5 left-8 right-8 flex justify-between">
        <span className="h-5 w-2.5 rounded-full border border-line bg-paper-deep shadow-sm" />
        <span className="h-5 w-2.5 rounded-full border border-line bg-paper-deep shadow-sm" />
      </span>
      <span className="relative block rounded-2xl border border-line bg-panel px-5 pb-4 pt-5 shadow-[0_24px_48px_-30px_rgba(26,24,24,0.55)] sm:px-7 sm:pb-5 sm:pt-6">
        <span className="flex items-center justify-between">
          <span className="label text-[9px]">Currently</span>
          <span className="label text-[9px] tabular-nums">
            {String(index + 1).padStart(2, "0")} / 04
          </span>
        </span>
        <span className="relative mt-1.5 block h-[1.2em] overflow-hidden text-[clamp(1.65rem,4.2vw,2.75rem)] font-semibold leading-[1.2] tracking-[-0.03em]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={roles[index]}
              initial={{ rotateX: -72, y: "38%", opacity: 0 }}
              animate={{ rotateX: 0, y: "0%", opacity: 1 }}
              exit={{ rotateX: 72, y: "-38%", opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="block origin-bottom whitespace-nowrap"
            >
              {roles[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </span>
  );
}
