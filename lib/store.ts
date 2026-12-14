"use client";

import { useSyncExternalStore } from "react";

/**
 * A tiny global store (no extra dependency). Holds the visitor's settings
 * and the shared "playground" values the hero particles read every frame.
 */
export type SiteState = {
  /** false = Motion off: no 3D, no smooth scroll, simple fades */
  motion: boolean;
  sound: boolean;
  /** the loader has handed off to the hero */
  rolled: boolean;
  /** low-end device or no WebGL: skip 3D */
  lowPower: boolean;
  touch: boolean;
  /** playground */
  particleColor: string;
  particleSpeed: number;
  waveAmount: number;
};

const initial: SiteState = {
  motion: true,
  sound: false,
  rolled: false,
  lowPower: false,
  touch: false,
  particleColor: "#F1ECE4",
  particleSpeed: 1,
  waveAmount: 0.35,
};

let state = initial;
const listeners = new Set<() => void>();

export const store = {
  get: () => state,
  set(patch: Partial<SiteState>) {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useSite<T>(selector: (s: SiteState) => T): T {
  return useSyncExternalStore(
    store.subscribe,
    () => selector(state),
    () => selector(initial),
  );
}

/** true when heavy motion (3D, pins, scrubs) should run */
export function useFullMotion() {
  return useSite((s) => s.motion);
}
