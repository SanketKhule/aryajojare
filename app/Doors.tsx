"use client";

import { motion } from "motion/react";
import { capabilities } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Doors() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="relative border-t border-line bg-paper-deep py-20 sm:py-28"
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
              01 — What I do
            </motion.p>
            <motion.h2
              id="capabilities-title"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="mt-4 max-w-xl text-3xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              Five doors.
              <br />
              <span className="text-muted">One destination: clarity.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.12, ease }}
            className="max-w-md text-sm leading-7 text-muted md:justify-self-end"
          >
            Every project starts with a question and ends with a decision.
            These are the five rooms I work in to get there — from raw rows to
            a report someone actually uses.
          </motion.p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-16">
          {capabilities.map((item, index) => (
            <motion.a
              key={item.number}
              href="#work"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease }}
              className="group w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
            >
              <span
                className="arch relative block h-60 overflow-hidden border border-black/10 shadow-[0_20px_40px_-26px_rgba(26,24,24,0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-2 sm:h-72 xl:h-80 dark:border-white/10"
                style={{ backgroundColor: item.color, color: item.ink }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0)_38%,rgba(0,0,0,0.34))]"
                />
                <span
                  aria-hidden="true"
                  className="arch absolute inset-2.5 border border-white/15"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-3 h-px w-10 -translate-x-1/2 bg-white/25"
                />
                <span className="relative flex h-full flex-col items-center justify-between px-4 py-7">
                  <span
                    className="font-mono text-[10px] tracking-[0.32em]"
                    style={{ color: item.ink, opacity: 0.62 }}
                  >
                    {item.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-[17%] top-[56%] size-2 rounded-full bg-[#e6d6bf] shadow-[0_1px_2px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)]"
                  />
                  <span
                    className="max-w-[8.5rem] text-center font-mono text-[8px] uppercase leading-4 tracking-[0.16em]"
                    style={{ color: item.ink, opacity: 0.55 }}
                  >
                    {item.tools}
                  </span>
                </span>
              </span>

              <span className="mt-4 flex items-baseline justify-between gap-2 px-0.5">
                <span className="text-sm font-semibold tracking-tight">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className="text-sm text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                >
                  ↗
                </span>
              </span>
              <span className="mt-1 block px-0.5 text-xs leading-5 text-muted">
                {item.caption}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
