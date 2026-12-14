"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "./gsap";
import { dur, ease, mq, stagger } from "./config";
import { useSite } from "@/lib/store";

export type MotionCtx = {
  root: HTMLElement;
  q: (sel: string) => Element[];
  isDesktop: boolean;
  isMobile: boolean;
};

/**
 * Every reel builds its scroll motion through this hook:
 * - useGSAP context → automatic cleanup of tweens, ScrollTriggers and SplitTexts on unmount / HMR
 * - rebuilds when the visitor toggles Motion; does nothing when Motion is off (content is already visible)
 * - gsap.matchMedia gives separate desktop / mobile setups
 *
 * `anchor` can be any element inside the reel; the reel is its closest <section> (or the anchor itself).
 */
export function useSectionMotion<T extends HTMLElement>(
  anchor: RefObject<T | null>,
  build: (ctx: MotionCtx) => void | (() => void),
  deps: unknown[] = [],
) {
  const motion = useSite((s) => s.motion);
  useGSAP(
    () => {
      const el = anchor.current;
      const root = (el?.closest("section") ?? el) as HTMLElement | null;
      if (!motion || !root) return;
      let mm: gsap.MatchMedia | undefined;
      // Each reel sets up in its own idle slot, so page load never sees one long task.
      const cancel = schedule(() => {
        const q = gsap.utils.selector(root) as (s: string) => Element[];
        mm = gsap.matchMedia();
        mm.add({ isDesktop: mq.desktop, isMobile: mq.mobile }, (c) => {
          const { isDesktop, isMobile } = c.conditions as { isDesktop: boolean; isMobile: boolean };
          return build({ root, q, isDesktop, isMobile });
        });
      });
      return () => {
        cancel();
        mm?.revert();
      };
    },
    { scope: anchor, dependencies: [motion, ...deps], revertOnUpdate: true },
  );
}

/* ---------- a tiny FIFO of setup jobs, one per idle callback, then a single refresh ---------- */
type Job = { run: () => void; dead: boolean };
const queue: Job[] = [];
let pumping = false;
let refreshTimer: ReturnType<typeof setTimeout> | undefined;

function idle(cb: () => void) {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 600 });
  else setTimeout(cb, 16);
}

function pump() {
  const job = queue.shift();
  if (!job) {
    pumping = false;
    // positions of earlier triggers depend on pins created later: sort + refresh once at the end
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 50);
    return;
  }
  if (!job.dead) job.run();
  idle(pump);
}

function schedule(run: () => void) {
  const job: Job = { run, dead: false };
  queue.push(job);
  if (!pumping) {
    pumping = true;
    idle(pump);
  }
  return () => {
    job.dead = true;
  };
}

/**
 * Serif headline rising line by line out of a mask.
 * The split happens only when the trigger is reached (no layout work at page load).
 */
export function revealLines(targets: Element | Element[] | undefined, trigger?: Element, start = "top 80%") {
  const els = (Array.isArray(targets) ? targets : targets ? [targets] : []).filter(Boolean);
  if (!els.length) return;
  gsap.set(els, { autoAlpha: 0 });
  ScrollTrigger.create({
    trigger: trigger ?? els[0],
    start,
    once: true,
    onEnter: () => {
      const split = SplitText.create(els, { type: "lines", mask: "lines", aria: "none" });
      gsap.set(els, { autoAlpha: 1 });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: dur.reveal,
        ease: ease.out,
        stagger: stagger.lines,
        onComplete: () => split.revert(),
      });
    },
  });
}

/** Small fade-up for groups of items. */
export function fadeUp(targets: Element[], trigger?: Element, start = "top 85%") {
  if (!targets.length) return;
  gsap.from(targets, {
    autoAlpha: 0,
    y: 24,
    duration: dur.base,
    stagger: stagger.items,
    ease: ease.out,
    scrollTrigger: { trigger: trigger ?? targets[0], start, once: true },
  });
}
