"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { useSite } from "@/lib/store";

/**
 * Page-wide motion for v3, in one place:
 * - [data-reveal] blocks rise in as they enter,
 * - the timeline playhead and the code caret keep moving.
 * With Motion off, everything is simply shown.
 */
export function V3Motion() {
  const motion = useSite((s) => s.motion);

  useGSAP(
    () => {
      if (!motion) return;

      // Hide only what is still below the fold, once, up front. (Hiding at the moment of entry
      // made blocks blink: visible → gone → fading in.) Anything already on screen stays put.
      const pending = gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.88);
      gsap.set(pending, { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(pending, {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: "auto" }),
      });

      // stat numbers count up from 0 the first time they come into view
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen: leave it
        const end = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals ?? 0);
        const n = { v: 0 };
        el.textContent = (0).toFixed(decimals);
        gsap.to(n, {
          v: end,
          duration: end > 100 ? 2 : 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = n.v.toFixed(decimals);
          },
        });
      });

      gsap.fromTo("[data-playhead]", { left: "8%" }, { left: "92%", duration: 9, ease: "none", repeat: -1 });
      gsap.to("[data-caret]", { autoAlpha: 0, duration: 0.5, ease: "steps(1)", repeat: -1, yoyo: true });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    },
    { dependencies: [motion], revertOnUpdate: true },
  );

  return null;
}
