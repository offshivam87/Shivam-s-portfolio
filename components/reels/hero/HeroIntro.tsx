"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { dur, ease, stagger } from "@/lib/animation/config";
import { registerHeroIntro } from "@/lib/animation/intro";
import { store } from "@/lib/store";

/**
 * Builds `heroIntro`, the hero's master timeline, and hands it to the loader so
 * loader → hero plays as one continuous sequence. Also:
 * - the fixed chrome turns to ink while the light hero is under it
 * - on scroll the giant name drifts up and the portrait sinks (parallax)
 */
export function HeroIntro() {
  const anchor = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP(() => {
    const section = anchor.current?.closest("section");
    if (!section) return;
    const html = document.documentElement;

    // Tone switch for the fixed UI. Not a motion effect, so it runs with Motion off too.
    const setTone = (light: boolean) => {
      if (light) html.dataset.tone = "light";
      else delete html.dataset.tone;
    };
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom 56px",
      onToggle: (self) => setTone(self.isActive),
      onRefresh: (self) => setTone(self.isActive || window.scrollY < 4),
    });

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!store.get().motion) return;
      const st = { trigger: section, start: "top top", end: "bottom top", scrub: true };
      gsap.to(section.querySelector("[data-hero-name]"), { yPercent: -35, ease: "none", scrollTrigger: st });
      gsap.to(section.querySelector("[data-hero='photo']"), { yPercent: 8, ease: "none", scrollTrigger: st });
    });
  });

  useGSAP(() => {
    const section = anchor.current?.closest("section");
    if (!section) return;
    const q = gsap.utils.selector(section);

    const build = contextSafe(({ short }: { short: boolean }) => {
      const tl = gsap.timeline({ defaults: { ease: ease.out } });
      if (!store.get().motion) return tl;
      const k = short ? 0.5 : 1;
      // Transforms only: the hero was painted (and measured for LCP) under the loader.
      tl.addLabel("start")
        .fromTo(q("[data-hero-name]"), { yPercent: 105 }, { yPercent: 0, duration: dur.slow * k, ease: ease.expo }, "start")
        .fromTo(
          q("[data-hero='photo']"),
          { yPercent: 22, rotate: -2 },
          { yPercent: 0, rotate: 0, duration: dur.slow * k, ease: ease.expo },
          "start+=0.12",
        )
        .fromTo(q("[data-hero='intro'] > *, [data-hero='roles'] > *"), { y: 22 }, { y: 0, duration: dur.base * k, stagger: stagger.items }, "start+=0.4");
      return tl;
    });

    return registerHeroIntro(build);
  });

  return <span ref={anchor} hidden />;
}
