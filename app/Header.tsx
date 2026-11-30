"use client";

import { useEffect, useState } from "react";
import { profile } from "./data";
import { LocalTime } from "./LocalTime";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const surfaces = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-dark]"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      setOverDark(
        surfaces.some((surface) => {
          const rect = surface.getBoundingClientRect();
          return rect.top <= 72 && rect.bottom >= 72;
        }),
      );
    };

    const schedule = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const initial = window.requestAnimationFrame(update);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.cancelAnimationFrame(initial);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
        overDark
          ? "border-white/10 bg-[#141210]/85 text-[#ece5dd]"
          : "border-line bg-paper/85"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[88rem] items-center justify-between gap-3 px-5 sm:h-[4.5rem] sm:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <span
            className={`grid size-9 place-items-center rounded-full text-sm font-semibold transition-transform duration-300 group-hover:-rotate-6 ${
              overDark ? "bg-[#ece5dd] text-[#1a1818]" : "bg-ink text-paper"
            }`}
          >
            A
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold tracking-tight sm:text-sm">
              {profile.name}
            </span>
            <span
              className={`label block text-[9px] ${
                overDark ? "text-[#b5a8a8]" : ""
              }`}
            >
              Data analyst
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`label relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100 ${
                overDark
                  ? "text-[#b5a8a8] after:bg-[#ece5dd] hover:text-[#f2ede7]"
                  : "after:bg-ink hover:text-ink"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className={`label hidden items-center gap-2 rounded-full border px-3 py-2 xl:inline-flex ${
              overDark
                ? "border-white/15 text-[#b5a8a8]"
                : "border-line text-muted"
            }`}
          >
            <span className="size-1.5 rounded-full bg-sage" />
            <span className="text-[9px] tracking-[0.14em]">
              IST <LocalTime />
            </span>
          </span>
          <ThemeToggle inverted={overDark} />
          <a
            href="#contact"
            className={`hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex ${
              overDark
                ? "bg-[#ece5dd] text-[#1a1818]"
                : "bg-ink text-paper"
            }`}
          >
            Let&apos;s talk
            <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`grid size-10 place-items-center rounded-full border transition-colors duration-300 md:hidden ${
              overDark
                ? "border-white/15 text-[#ece5dd] hover:bg-white/10"
                : "border-line text-ink hover:bg-paper-deep"
            }`}
          >
            {open ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="size-4"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="size-4"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={`border-t md:hidden ${
            overDark ? "border-white/10 bg-[#141210]" : "border-line bg-paper"
          }`}
        >
          <nav aria-label="Mobile" className="mx-auto max-w-[88rem] px-5 py-4">
            <ul
              className={`divide-y ${
                overDark ? "divide-white/10" : "divide-line"
              }`}
            >
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-medium tracking-tight"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={overDark ? "text-[#6f6462]" : "text-faint"}
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div
              className={`label mt-4 flex items-center justify-between gap-3 pb-2 ${
                overDark ? "text-[#b5a8a8]" : ""
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-sage" />
                Open to opportunities
              </span>
              <span className="text-[9px] tracking-[0.14em]">
                <LocalTime /> IST
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
