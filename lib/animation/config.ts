/**
 * One place for every shared timing value. Change the feel of the whole site here.
 * Motion should feel like an editor's hands: quick on the cut, smooth on the hold.
 */
export const ease = {
  out: "power3.out",
  inOut: "power3.inOut",
  expo: "expo.out",
  /** CSS / Framer Motion equivalent of power3.out */
  css: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export const dur = {
  /** two frames at 24fps: the white flash on a hard cut */
  cut: 2 / 24,
  fast: 0.4,
  base: 0.9,
  reveal: 1.1,
  slow: 1.6,
};

export const stagger = {
  lines: 0.09,
  chars: 0.02,
  items: 0.07,
};

/** Loader timings (seconds). The full first-visit sequence stays under ~2.5s before the gate. */
export const loader = {
  countDuration: 1.35,
  /** If nobody presses Enter, roll by ourselves. */
  autoRollAfter: 1.6,
  /** Return visits in the same session */
  shortDuration: 0.35,
};

export const FPS = 24;

/** Breakpoints for gsap.matchMedia */
export const mq = {
  desktop: "(min-width: 1024px)",
  mobile: "(max-width: 1023px)",
  fine: "(hover: hover) and (pointer: fine)",
};
