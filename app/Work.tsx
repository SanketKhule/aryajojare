"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { projects } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative bg-paper px-4 py-20 sm:px-6 sm:py-24"
    >
      <div
        data-nav-dark
        className="relative mx-auto max-w-[84rem] overflow-hidden rounded-[2rem] bg-[#151312] px-5 py-16 text-[#ede8e2] shadow-[0_40px_80px_-60px_rgba(26,24,24,0.9)] sm:rounded-[2.5rem] sm:px-10 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 size-[24rem] rounded-full bg-[#a4552c]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 size-[22rem] rounded-full bg-[#c4b0b0]/10 blur-3xl"
        />

        <div className="relative">
          <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, ease }}
                className="label text-[#c4b0b0]"
              >
                03 — Selected work
              </motion.p>
              <motion.h2
                id="work-title"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.05, ease }}
                className="mt-4 text-4xl font-semibold leading-[0.98] tracking-[-0.035em] sm:text-5xl lg:text-6xl"
              >
                Proof, in the
                <br />
                <span className="text-[#a89b95]">numbers.</span>
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
              className="max-w-sm text-sm leading-7 text-[#a89b95] md:justify-self-end"
            >
              Three end-to-end projects — from cleaning raw rows to shipping a
              view someone can read in ten seconds. Full notebooks and files
              available on request.
            </motion.p>
          </div>

          <div className="mt-12 border-t border-white/10">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.05, ease }}
                className="group grid items-center gap-5 border-b border-white/10 py-8 lg:grid-cols-[2rem_17rem_1fr_auto] lg:gap-8 lg:py-10 xl:grid-cols-[2.5rem_19rem_1fr_auto]"
              >
                <span className="label hidden text-[#6f6462] lg:block">
                  {project.number}
                </span>

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <div className="aspect-[8/5]">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={800}
                      height={500}
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="label absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[8px] text-[#f2ede7] backdrop-blur">
                    Case study
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="label text-[#c4b0b0]">
                      {project.category}
                    </span>
                    <span className="label text-[#6f6462]">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#f2ede7] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#a89b95]">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#cfc4bd]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden size-11 place-items-center rounded-full border border-white/15 text-[#a89b95] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#c4b0b0]/60 group-hover:text-[#f2ede7] lg:grid"
                >
                  ↗
                </span>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            <p className="max-w-md text-xs leading-6 text-[#6f6462]">
              More dashboards and notebooks live in the archive — ask and
              I&apos;ll walk you through the process.
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#ede8e2] px-5 py-3 text-sm font-medium text-[#1a1818] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Request the full story
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
