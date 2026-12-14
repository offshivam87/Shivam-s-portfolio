"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/lib/animation/config";
import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { vzualvibe } from "@/data/portfolio";

/** REEL 06 · VZUALVIBE. Three services as large rows that open on hover / tap (Framer Motion). */
export function Reel06VzualVibe() {
  const [open, setOpen] = useState<number | null>(null);


  return (
    <section id="vzualvibe" tabIndex={-1} aria-labelledby="vv-title" className="px-frame relative py-32 outline-none">
      <ReelMotion name="vzualvibe" />
      <ReelHeader id="vzualvibe" />
      <h2 id="vv-title" data-title className="display mt-16 text-[clamp(3rem,8vw,8.5rem)] text-bone">
        {vzualvibe.name} — <em className="text-bone/75">{vzualvibe.mission}.</em>
      </h2>
      <p className="mt-8 max-w-xl text-lg text-bone/80">{vzualvibe.intro}</p>

      <ul data-rows className="mt-16 border-t border-hairline">
        {vzualvibe.services.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={s.title} data-row className="border-b border-hairline" onPointerEnter={() => setOpen(i)} onPointerLeave={() => setOpen(null)}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`svc-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-baseline gap-6 py-7 text-left"
              >
                <span className="mono text-ash tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className={`display flex-1 text-5xl transition-colors sm:text-7xl ${isOpen ? "text-bone" : "text-bone/70"}`}>
                  {s.title}
                </span>
                <motion.span
                  aria-hidden
                  className="mono text-bone"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.35, ease: ease.css }}
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`svc-${i}`}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.35, ease: ease.css }}
                    className="pb-8 pl-12 sm:pl-14"
                  >
                    <p className="max-w-xl text-lg text-bone/80">{s.body}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
