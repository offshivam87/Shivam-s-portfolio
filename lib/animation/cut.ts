"use client";

import { gsap } from "./gsap";
import { dur } from "./config";
import { store } from "@/lib/store";
import { sound } from "@/lib/sound";

/**
 * A hard cut, not a fade: a 2-frame white flash, then the stage colour switches instantly.
 * With Motion off the colour still changes, but without the flash.
 */
export function hardCut(to: "blue" | "black") {
  const stage = document.getElementById("stage");
  const flash = document.getElementById("flash");
  if (!stage || stage.dataset.cut === to) return;
  if (store.get().motion && flash) {
    gsap.killTweensOf(flash);
    gsap.set(flash, { opacity: 0.9 });
    gsap.set(flash, { opacity: 0, delay: dur.cut });
  }
  stage.dataset.cut = to;
  document.documentElement.dataset.cut = to;
  sound.click(to === "blue" ? 1.2 : 0.8);
}
