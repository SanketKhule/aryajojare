"use client";

import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { LocalTime } from "./LocalTime";
import { profile } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    external: false,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
];

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#ece5dd] outline-none transition-colors placeholder:text-white/30 focus:border-[#c4b0b0] focus:bg-white/[0.07]";

const labelClass =
  "block font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#857878]";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\nFrom: ${name} (${email})`;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section
      id="contact"
      data-nav-dark
      aria-labelledby="contact-title"
      className="relative overflow-hidden rounded-t-[2rem] bg-[#141210] text-[#ece5dd] sm:rounded-t-[2.5rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 size-[30rem] rounded-full bg-[#a4552c]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 size-[26rem] rounded-full bg-[#4a3540]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 size-[36rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-36 size-[27rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-52 size-[18rem] rounded-full border border-white/[0.06]"
      />

      <div className="relative mx-auto max-w-[88rem] px-5 pb-8 pt-20 sm:px-8 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, ease }}
              className="label text-[#c4b0b0]"
            >
              05 — Contact
            </motion.p>

            <motion.h2
              id="contact-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: 0.05, ease }}
              className="mt-5 text-[clamp(2.9rem,7vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.04em]"
            >
              Let&apos;s make
              <br />
              <span className="text-[#c4b0b0]">the numbers</span>
              <br />
              talk.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.12, ease }}
              className="mt-6 max-w-md text-sm leading-7 text-[#a89b95]"
            >
              Have a role, a project or just a dataset that needs a second
              pair of eyes? I&apos;d love to hear about it. I usually reply
              within a day.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.18, ease }}
              className="mt-10 border-t border-white/10"
            >
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-4 border-b border-white/10 py-4 transition-colors hover:border-[#c4b0b0]/40"
                >
                  <span className="label w-16 shrink-0 text-[9px] text-[#857878]">
                    {link.label}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#ece5dd] sm:text-base">
                    {link.value}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[#6f6462] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ece5dd]"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#cfc4bd]">
                <span className="size-1.5 rounded-full bg-[#8fae7e]" />
                Open to opportunities
              </span>
              <span className="label flex items-center gap-2 text-[9px] text-[#857878]">
                <span className="size-1.5 rounded-full bg-[#c4b0b0]" />
                IST <LocalTime />
              </span>
            </motion.div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="h-fit rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold tracking-tight">
                Send a note
              </h3>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-[#857878]">
                Direct line
              </span>
            </div>
            <p className="mt-2 text-xs leading-5 text-[#857878]">
              Your mail app opens with everything ready to send.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Your name
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Arya"
                  className={fieldClass}
                />
              </label>
              <label className={labelClass}>
                Your email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </label>
            </div>

            <label className={`${labelClass} mt-4`}>
              Message
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me what you're working on..."
                className={`${fieldClass} resize-none`}
              />
            </label>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p aria-live="polite" className="text-[11px] text-[#857878]">
                {sent
                  ? "Your email app should be open with the message ready."
                  : "I'll reply as soon as I can."}
              </p>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-[#ece5dd] px-5 py-3 text-sm font-medium text-[#1a1818] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Send message
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </button>
            </div>
          </motion.form>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none text-center text-[clamp(4.5rem,17vw,15rem)] font-semibold leading-none tracking-[-0.05em]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px rgba(236,229,221,0.22)",
          }}
        >
          ARYA
        </p>

        <footer className="mt-10 flex flex-col gap-5 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-tight">
              {profile.name}
            </p>
            <p className="mt-1 text-xs text-[#857878]">
              © 2026 · Built with curiosity and clean data.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <span className="label text-[9px] text-[#6f6462]">
              {profile.location}
            </span>
            <a
              href="#home"
              className="label text-[9px] text-[#857878] transition-colors hover:text-[#ece5dd]"
            >
              Back to top ↑
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="label text-[9px] text-[#857878] transition-colors hover:text-[#ece5dd]"
            >
              Email ↗
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
