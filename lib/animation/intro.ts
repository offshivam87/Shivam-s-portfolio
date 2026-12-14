"use client";

import type { gsap } from "gsap";

/**
 * Handoff between the loader and the hero, so both play as ONE GSAP sequence.
 * The hero registers a builder for its intro timeline; the loader nests it in its master timeline.
 */
type Builder = (opts: { short: boolean }) => ReturnType<typeof gsap.timeline>;

let heroBuilder: Builder | null = null;
const waiters: ((b: Builder) => void)[] = [];

export function registerHeroIntro(b: Builder) {
  heroBuilder = b;
  waiters.splice(0).forEach((w) => w(b));
  return () => {
    if (heroBuilder === b) heroBuilder = null;
  };
}

export function whenHeroIntro(): Promise<Builder> {
  return heroBuilder ? Promise.resolve(heroBuilder) : new Promise((r) => waiters.push(r));
}

