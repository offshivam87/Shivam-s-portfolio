"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import type { WorkItem } from "@/data/portfolio";
import { ease } from "@/lib/animation/config";
import { shown } from "@/lib/show";

/** Full-screen case view: the video and three short lines (brief, what I did, result). */
export function CaseModal({ item, onClose }: { item: WorkItem | null; onClose: () => void }) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    lastFocus.current = document.activeElement as HTMLElement;
    lenis?.stop();
    document.documentElement.classList.add("is-locked");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      document.documentElement.classList.remove("is-locked");
      lastFocus.current?.focus({ preventScroll: true });
    };
  }, [item, lenis, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.slug}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="grid max-h-full w-full max-w-6xl gap-8 overflow-auto lg:grid-cols-[auto_1fr] lg:items-center"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: ease.css }}
            onClick={(e) => e.stopPropagation()}
          >
            <video
              key={item.video}
              src={item.video}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="mx-auto max-h-[78svh] w-auto max-w-full rounded-xl bg-black"
              style={{ aspectRatio: item.aspect }}
            />
            <div>
              <p className="mono text-ash">
                {item.category === "motion" ? "Motion" : "Edit"} · {item.platform}
                {shown(item.year) ? ` · ${item.year}` : ""}
              </p>
              <h3 id="case-title" className="display mt-3 text-5xl text-bone sm:text-6xl">
                {item.title}
              </h3>
              <dl className="mt-8 space-y-5">
                {[
                  ["The brief", item.brief],
                  ["What I did", item.did],
                  ["The result", item.result],
                ]
                  .filter(([, v]) => shown(v))
                  .map(([k, v]) => (
                    <div key={k} className="border-t border-hairline pt-4">
                      <dt className="mono text-ash">{k}</dt>
                      <dd className="mt-1 text-lg text-bone/90">{v}</dd>
                    </div>
                  ))}
                <div className="border-t border-hairline pt-4">
                  <dt className="mono text-ash">Role</dt>
                  <dd className="mt-1 text-lg text-bone/90">{item.role}</dd>
                </div>
              </dl>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="mono mt-8 rounded-full border border-bone/30 px-5 py-3 text-bone hover:border-bone"
              >
                Close · Esc
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
