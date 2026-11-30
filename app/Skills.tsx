"use client";

import { motion } from "motion/react";
import {
  certifications,
  marqueeTools,
  skillGroups,
} from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

const marqueeItems = [...marqueeTools, ...marqueeTools];

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden border-t border-line bg-paper-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, ease }}
              className="label"
            >
              04 — Toolkit
            </motion.p>
            <motion.h2
              id="skills-title"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              Fluent in spreadsheets,
              <br />
              <span className="text-muted">queries &amp; stories.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="max-w-md text-sm leading-7 text-muted md:justify-self-end"
          >
            The tools change; the habit stays — ask a clear question, keep the
            data honest and make the answer easy to act on.
          </motion.p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="marquee mt-14 select-none overflow-hidden border-y border-line py-5"
      >
        <div className="marquee-track items-center gap-8 pr-8 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
          {marqueeItems.map((tool, index) => (
            <span
              key={`${tool}-${index}`}
              className="flex shrink-0 items-center gap-8"
            >
              {tool}
              <span className="size-1.5 rounded-full bg-terracotta/70" />
            </span>
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="marquee select-none overflow-hidden border-b border-line py-5"
      >
        <div className="marquee-track is-reverse items-center gap-8 pr-8 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
          {marqueeItems.map((tool, index) => (
            <span
              key={`${tool}-${index}`}
              className="ink-outline flex shrink-0 items-center gap-8"
            >
              {tool}
              <span className="size-1.5 rounded-full bg-terracotta/40" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-[88rem] px-5 sm:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.07, ease }}
              className="rounded-[1.75rem] border border-line bg-panel/70 p-6 transition-colors hover:bg-panel"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-tight">
                  {group.label}
                </h3>
                <span className="label text-[9px]">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-muted">{group.note}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-paper/60 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Certifications
            </h3>
            <span className="label text-[9px]">
              {certifications.length} credentials
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease }}
                className="group flex min-h-32 flex-col justify-between gap-6 rounded-2xl border border-line bg-paper/50 p-5 transition-colors hover:bg-panel"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="label text-[8px] text-faint">
                    Certificate
                  </span>
                  <span className="label text-[8px] text-faint">
                    0{index + 1}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium leading-6 tracking-tight">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {cert.org}
                  </p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.25, ease }}
              className="flex min-h-32 flex-col justify-between gap-6 rounded-2xl border border-dashed border-line p-5"
            >
              <span className="label text-[8px] text-faint">In progress</span>
              <div>
                <p className="text-sm font-medium leading-6 tracking-tight">
                  Advanced SQL &amp; statistics
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Always one more skill.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
