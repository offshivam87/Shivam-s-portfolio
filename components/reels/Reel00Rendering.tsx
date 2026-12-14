"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { dur, ease, FPS, loader as L } from "@/lib/animation/config";
import { whenHeroIntro } from "@/lib/animation/intro";
import { store } from "@/lib/store";
import { sound } from "@/lib/sound";

type Phase = "count" | "gate" | "rolling" | "done";

const fmt = (frames: number) => {
  const f = Math.floor(frames);
  const s = Math.floor(f / FPS);
  return `00:00:${String(s).padStart(2, "0")}:${String(f % FPS).padStart(2, "0")}`;
};

/**
 * REEL 00 · RENDERING
 * Timecode counts up while fonts + the hero image are ready, then a glowing Enter key:
 * "Press Enter to roll". The key opens like a door of warm light straight into the hero intro.
 * The hero is already server-rendered and visible underneath, so LCP and crawlers are unaffected.
 */
export function Reel00Rendering() {
  const root = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const keyRef = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<Phase>("count");
  const rolling = useRef(false);

  const roll = useCallback(async (withSound: boolean, short = false) => {
    if (rolling.current) return;
    rolling.current = true;
    setPhase("rolling");
    if (withSound) {
      sound.enable();
      store.set({ sound: true });
      sound.click(1.2);
    }
    sessionStorage.setItem("rolled", "1");

    const buildHero = await whenHeroIntro();
    const el = root.current!;
    const master = gsap.timeline({
      defaults: { ease: ease.out },
      onComplete: () => setPhase("done"),
    });

    if (short) {
      master.to(el, { autoAlpha: 0, duration: L.shortDuration }, 0);
    } else {
      // The key opens like a door of warm light, the light floods the frame, then cuts to the hero.
      master
        .to("[data-door]", { rotateY: -112, duration: 0.7, ease: "power2.inOut" }, 0)
        .to("[data-gate-copy]", { autoAlpha: 0, y: 8, duration: 0.3 }, 0)
        .fromTo("[data-light]", { scale: 0.6, opacity: 0.9 }, { scale: 38, opacity: 1, duration: 0.85, ease: "power3.in" }, 0.35)
        .to(el, { autoAlpha: 0, duration: dur.fast, ease: "power1.out" }, 1.1);
    }
    // Release scroll and the playhead the moment the hero starts.
    master.call(() => store.set({ rolled: true }), [], short ? 0.1 : 1.1);
    master.add(buildHero({ short }), short ? 0.05 : 1.0);
  }, []);

  // Kick off: decide full / short / skip.
  useEffect(() => {
    const seen = sessionStorage.getItem("rolled") === "1";
    // Same rule as the Experience provider (whose effect runs after this child's).
    const saved = localStorage.getItem("motion");
    const motion = saved ? saved === "on" : !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!motion) {
      // No intro at all: content is already there.
      gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: () => setPhase("done") });
      store.set({ rolled: true });
      return;
    }

    if (seen) {
      void roll(false, true);
      return;
    }

    // Count up while critical assets settle (min duration so it reads as a moment, max ~1.3s).
    const counter = { f: 0 };
    const hero = document.querySelector<HTMLImageElement>("[data-hero-img]");
    const ready = Promise.all([
      document.fonts?.ready,
      hero && !hero.complete ? hero.decode().catch(() => undefined) : undefined,
    ]);
    const tl = gsap.to(counter, {
      f: L.countDuration * FPS,
      duration: L.countDuration,
      ease: "none",
      onUpdate: () => {
        if (tcRef.current) tcRef.current.textContent = fmt(counter.f);
      },
    });
    void Promise.all([ready, tl.then()]).then(() => setPhase((p) => (p === "count" ? "gate" : p)));
    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // Gate: Enter / click / any scroll intent rolls. Auto-roll if nobody acts.
  useEffect(() => {
    if (phase !== "gate") return;
    keyRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        void roll(false);
      }
    };
    const onIntent = () => void roll(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });
    const t = window.setTimeout(() => void roll(false), L.autoRollAfter * 1000);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onIntent);
      window.removeEventListener("touchmove", onIntent);
      window.clearTimeout(t);
    };
  }, [phase, roll]);

  useGSAP(
    () => {
      if (phase !== "gate") return;
      gsap.fromTo(
        "[data-key-wrap]",
        { autoAlpha: 0, y: 16, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: ease.out },
      );
      gsap.fromTo("[data-gate-copy] > *", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.06, delay: 0.15, duration: 0.5 });
    },
    { scope: root, dependencies: [phase] },
  );

  if (phase === "done") return null;

  return (
    <div
      ref={root}
      id="rendering"
      className="loader fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black"
      role="dialog"
      aria-modal="true"
      aria-label="Intro: press Enter to start"
    >
      {/* count */}
      <div
        className={`mono absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-300 ${phase === "count" ? "opacity-100" : "opacity-0"}`}
      >
        <p className="text-ash">Rendering</p>
        <p className="mt-2 text-lg tracking-[0.2em] text-signal tabular-nums">
          <span ref={tcRef}>00:00:00:00</span>
        </p>
      </div>

      {/* gate */}
      {phase !== "count" && (
        <div className="flex flex-col items-center">
          <div data-key-wrap className="relative invisible" style={{ perspective: "900px" }}>
            {/* warm light behind the door */}
            <div
              data-light
              aria-hidden
              className="pointer-events-none absolute inset-0 m-auto size-full rounded-2xl"
              style={{
                background: "radial-gradient(closest-side, #fff4e0 0%, #ffb27a 45%, #ff5a1f 75%, transparent 100%)",
                filter: "blur(2px)",
              }}
            />
            <button
              ref={keyRef}
              type="button"
              onClick={() => void roll(false)}
              data-door
              className="loader-key relative flex h-32 w-36 origin-left flex-col items-start justify-between rounded-2xl bg-gradient-to-b from-[#1b1b1b] to-[#0c0c0c] p-4 text-left sm:h-36 sm:w-44"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
              aria-label="Press Enter to roll"
            >
              <span className="mono text-ash">Enter</span>
              <span className="display self-end text-6xl text-bone">↵</span>
            </button>
          </div>
          <div data-gate-copy className="mt-10 flex flex-col items-center gap-4 text-center">
            <p className="display text-4xl text-bone sm:text-5xl">
              Press Enter to <em>roll.</em>
            </p>
            <p className="mono flex items-center gap-3 text-ash">
              Sound on?
              <button type="button" className="u-link text-bone" onClick={() => void roll(true)}>
                Yes
              </button>
              /
              <button type="button" className="u-link text-bone" onClick={() => void roll(false)}>
                No
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
