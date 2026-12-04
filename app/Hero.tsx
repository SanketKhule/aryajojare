"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FlipWord } from "./FlipWord";
import { LocalTime } from "./LocalTime";
import { profile } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden"
      style={{
        background:
          "radial-gradient(125% 95% at 68% 16%, var(--hero-from) 0%, var(--hero-mid) 48%, var(--hero-to) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-line"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[88rem] flex-col px-5 sm:min-h-[calc(100svh-4.5rem)] sm:px-8">
        <div className="grid flex-1 items-center gap-12 pb-8 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:pb-16 lg:pt-20">
          <div className="relative z-20 max-w-[36rem] lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="label flex items-center gap-2.5 text-ink"
            >
              <span className="size-1.5 rounded-full bg-terracotta" />
              Aspiring Data Analyst · BCS 2026
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease }}
              className="mt-6 text-[clamp(2.65rem,7vw,5.2rem)] font-semibold leading-[0.97] tracking-[-0.035em]"
            >
              <span className="sr-only">
                Hi, I&apos;m Arya Jojare. I&apos;m an aspiring data analyst
                turning raw data into clear decisions.
              </span>
              <span aria-hidden="true" className="block">
                Hi, I&apos;m Arya.
              </span>
              <span
                aria-hidden="true"
                className="mt-2 block font-light text-muted"
              >
                I&apos;m an aspiring
              </span>
              <span aria-hidden="true" className="mt-6 block">
                <FlipWord />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease }}
              className="mt-7 max-w-[34rem] text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
            >
              BCS graduate turning messy datasets into clear dashboards and
              confident decisions. I work across Excel, SQL, Power BI and
              Python — and I care as much about the story as the spreadsheet.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Explore my work
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-6 py-3.5 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-panel"
              >
                Download résumé
                <span aria-hidden="true" className="text-faint">
                  ↓
                </span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-7 flex items-center gap-2 text-xs text-muted"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-sage" />
              </span>
              Open to data analyst roles &amp; internships
            </motion.p>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="relative mx-auto -mt-4 w-full max-w-[20rem] sm:max-w-[23rem] lg:absolute lg:bottom-[4.5rem] lg:right-6 lg:mt-0 lg:w-[min(40vw,32rem)] lg:max-w-none xl:right-10"
        >
          <div
            aria-hidden="true"
            className="absolute bottom-10 left-1/2 h-[72%] w-[92%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(196,176,176,0.55),rgba(196,176,176,0)_68%)] blur-2xl dark:bg-[radial-gradient(circle_at_center,rgba(107,92,92,0.4),rgba(107,92,92,0)_68%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-[14%] top-[3%] hidden h-[62%] rounded-full bg-[radial-gradient(circle_at_center,rgba(217,198,198,0.24),rgba(217,198,198,0)_70%)] blur-2xl dark:block"
          />
          <Image
            src="/arya-portrait.png"
            alt="Arya Jojare, aspiring data analyst"
            width={922}
            height={1152}
            priority
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="relative h-auto w-full object-contain drop-shadow-[0_34px_60px_rgba(58,38,30,0.24)] dark:drop-shadow-[0_34px_60px_rgba(0,0,0,0.65)]"
          />
          <div className="absolute left-0 top-[20%] hidden items-center gap-2 rounded-full border border-line bg-panel/95 px-3.5 py-2 text-[11px] font-medium text-ink shadow-lg shadow-black/5 backdrop-blur lg:inline-flex">
            <span className="size-1.5 rounded-full bg-terracotta" />
            CGPA 7.81 · BCS
          </div>
        </motion.div>

        <div className="relative z-20 mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-4">
          <span className="label flex items-center gap-2 text-[9px] text-ink">
            Scroll to explore
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </span>
          <span className="label hidden text-[9px] sm:inline-flex">
            {profile.location}
          </span>
          <span className="label hidden text-[9px] lg:inline-flex">
            Excel · SQL · Power BI · Python
          </span>
          <span className="label flex items-center gap-2 text-[9px]">
            <span className="size-1.5 rounded-full bg-sage" />
            IST <LocalTime />
          </span>
        </div>
      </div>
    </section>
  );
}
