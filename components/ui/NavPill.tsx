"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, person } from "@/data/portfolio";
import { ease } from "@/lib/animation/config";
import { MagneticButton } from "./MagneticButton";

export function NavPill() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      {/* top corner labels */}
      <div className="tone-aware px-frame flex items-start justify-between pt-4">
        <p className="mono hidden items-center gap-2 text-ash lg:flex">
          <span className="relative inline-block size-2 rounded-full bg-signal">
            <span className="absolute inset-0 animate-ping rounded-full bg-signal/60 motion-reduce:hidden" />
          </span>
          REC — EDITOR. MOTION. CODE.
        </p>
        <p className="mono hidden text-ash lg:block">
          {person.locationShort.toUpperCase()} · {person.coordinates}
        </p>
      </div>

      <nav
        aria-label="Primary"
        className="pointer-events-auto absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/10 bg-[#0b0b0b] py-1.5 pl-5 pr-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
      >
        <a href="#cold-open" className="display mr-3 text-2xl leading-none text-[#f1ece4]" aria-label="Shivam Mishra, back to top">
          {person.firstName}
        </a>
        <ul className="hidden items-center md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-full px-3 py-2 text-sm text-[#f1ece4]/80 transition-colors hover:text-[#f1ece4]"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="ml-1 hidden sm:inline-flex">
          <MagneticButton href="#contact" className="whitespace-nowrap rounded-full bg-signal px-4 py-2 text-sm font-medium text-[#0b0b0b]">
            Let&apos;s talk ↗
          </MagneticButton>
        </span>
        <button
          type="button"
          className="mono ml-1 rounded-full border border-white/15 px-4 py-2.5 text-[#f1ece4] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="glass pointer-events-auto fixed inset-x-3 top-20 rounded-3xl p-6 md:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: ease.css }}
          >
            <ul className="flex flex-col gap-1">
              {[...nav, { label: "Let's talk ↗", href: "#contact" }].map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.35, ease: ease.css }}
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="display block py-2 text-5xl text-bone"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
