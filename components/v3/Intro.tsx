"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animation/gsap";
import { store } from "@/lib/store";

const word = "shivam";

/**
 * Page-load intro:
 * 1. an orange ✦ spins in at the centre, "shivam." writes in letter by letter,
 * 2. the wordmark flies up into the nav logo's place while the paper lifts away,
 * 3. the hero builds: tickers fade in, the giant lines rise out of their masks, the cut-out grows in.
 * Scrolling stays locked until it is done. Motion off / reduced motion: no intro at all.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useLayoutEffect(() => {
    const saved = localStorage.getItem("motion");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionOn = saved ? saved === "on" : !reduce;

    if (!motionOn) {
      root.current!.style.display = "none";
      store.set({ rolled: true });
      return;
    }
    const finish = () => {
      store.set({ rolled: true });
      setDone(true);
    };

    window.scrollTo(0, 0);
    const el = root.current!;
    const q = gsap.utils.selector(el);
    const navLogo = document.querySelector<HTMLElement>("[data-logo-text]");
    const navLogoPill = document.querySelector<HTMLElement>(".v-logo");
    const hero = gsap.utils.selector(document.querySelector(".v-hero"));

    const ctx = gsap.context(() => {
      // hidden start states for what the intro reveals
      gsap.set(navLogoPill, { autoAlpha: 0 });
      gsap.set(".v-nav ul", { autoAlpha: 0, y: -16 });
      gsap.set(hero(".v-l1, .v-l2, .v-hero-meta"), { autoAlpha: 0 });
      gsap.set(hero(".v-g1, .v-g2"), { clipPath: "inset(0% 0% 100% 0%)", yPercent: 30 });
      gsap.set(hero(".v-portrait"), { autoAlpha: 0, y: 90, scale: 0.94, filter: "blur(12px)" });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, onComplete: finish });

      tl.from(q("[data-star]"), { scale: 0, rotate: -180, duration: 0.7, ease: "back.out(2)" })
        .from(q("[data-ch]"), { yPercent: 110, duration: 0.55, stagger: 0.045 }, "-=0.25")
        .from(q("[data-dot]"), { scale: 0, duration: 0.35, ease: "back.out(3)" }, "-=0.15")
        .addLabel("fly", "+=0.35");

      // FLIP the wordmark onto the nav logo
      tl.to(
        q("[data-word]"),
        {
          duration: 0.9,
          ease: "expo.inOut",
          x: () => {
            const a = q("[data-word]")[0].getBoundingClientRect();
            const b = navLogo!.getBoundingClientRect();
            return b.left - a.left;
          },
          y: () => {
            const a = q("[data-word]")[0].getBoundingClientRect();
            const b = navLogo!.getBoundingClientRect();
            return b.top - a.top;
          },
          scale: () => parseFloat(getComputedStyle(navLogo!).fontSize) / parseFloat(getComputedStyle(q("[data-word]")[0]).fontSize),
        },
        "fly",
      )
        .to(q("[data-star]"), { autoAlpha: 0, scale: 0.4, duration: 0.4, ease: "power2.in" }, "fly")
        .to(q("[data-paper]"), { autoAlpha: 0, duration: 0.7, ease: "power2.inOut" }, "fly+=0.35")
        .set(navLogoPill, { autoAlpha: 1 }, "fly+=0.9")
        .set(q("[data-mark]"), { autoAlpha: 0 }, "fly+=0.9")

        // the hero builds underneath
        .to(hero(".v-portrait"), { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1.4, ease: "expo.out" }, "fly+=0.45")
        .to(hero(".v-g1, .v-g2"), { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, duration: 1.1, stagger: 0.12, ease: "expo.out" }, "fly+=0.55")
        .to(hero(".v-l1, .v-l2, .v-hero-meta"), { autoAlpha: 1, duration: 0.8, stagger: 0.08 }, "fly+=0.85")
        .to(".v-nav ul", { autoAlpha: 1, y: 0, duration: 0.7 }, "fly+=0.8")
        // leave no inline transforms or filters behind
        .set(hero(".v-portrait, .v-g1, .v-g2"), { clearProps: "transform,filter,clipPath,opacity,visibility" })
        .set([navLogoPill, ".v-nav ul"], { clearProps: "all" });
    });

    return () => ctx.revert();
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="v-intro" aria-hidden>
      <div data-paper className="v-intro-paper" />
      <div data-mark className="v-intro-mark">
        <span data-word className="v-intro-word">
          <span data-star className="v-intro-star">
            ✦
          </span>
          {word.split("").map((c, i) => (
            <span key={i} className="v-intro-clip">
              <span data-ch style={{ display: "inline-block" }}>
                {c}
              </span>
            </span>
          ))}
          <span data-dot style={{ display: "inline-block", color: "var(--v-orange)" }}>
            .
          </span>
        </span>
      </div>
    </div>
  );
}
