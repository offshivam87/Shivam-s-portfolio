"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { store, useSite } from "@/lib/store";

/**
 * Page-wide motion for v3, in one place:
 * - opens the scroll lock (v3 has no loader),
 * - [data-reveal] blocks rise in as they enter,
 * - the process dial fills 0 → 100% on scroll,
 * - the timeline playhead and the code caret keep moving.
 * With Motion off, everything is simply shown.
 */
export function V3Motion() {
  const motion = useSite((s) => s.motion);

  useEffect(() => {
    store.set({ rolled: true });
  }, []);

  useGSAP(
    () => {
      if (!motion) return;

      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      const dial = document.querySelector<HTMLElement>("[data-dial]");
      if (dial) {
        const arc = dial.querySelector<SVGPathElement>("[data-dial-arc]");
        const len = arc?.getTotalLength() ?? 0;
        arc?.setAttribute("stroke-dasharray", String(len));
        const num = dial.querySelector<HTMLElement>("[data-dial-num]");
        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: "none",
          scrollTrigger: { trigger: dial, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
          onUpdate: () => {
            arc?.setAttribute("stroke-dashoffset", String(len * (1 - state.p)));
            if (num) num.textContent = String(Math.round(state.p * 100));
          },
        });
      }

      gsap.fromTo("[data-playhead]", { left: "8%" }, { left: "92%", duration: 9, ease: "none", repeat: -1 });
      gsap.to("[data-caret]", { autoAlpha: 0, duration: 0.5, ease: "steps(1)", repeat: -1, yoyo: true });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { dependencies: [motion], revertOnUpdate: true },
  );

  return null;
}
