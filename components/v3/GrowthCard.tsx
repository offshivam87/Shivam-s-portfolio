"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useSite } from "@/lib/store";

/** Real RB Earthing Instagram screenshots, both cropped to 709 × 780 so they line up. */
const BEFORE_SHOT = "/proof/rb-earthing-instagram-before.jpg"; // 183 followers, 24.4K views / 30 days
const AFTER_SHOT = "/proof/rb-earthing-instagram.jpg"; // 3,408 followers, 1.1M views / 30 days

/** The sequence, in ms after the card comes into view. */
const T = {
  textIn: 2600, // "30 days later" fades in over the before screen
  afterIn: 4000, // the after screenshot fades in
  end: 6600,
};

/** Highlight rings, in % of the 709 × 780 crop: on the before screenshot, then on the after one. */
const FOLLOWERS = { left: 49, top: 11.8, width: 19.5, height: 10.8 };
const DASHBOARD = { left: 2.6, top: 78.3, width: 95, height: 13.8 };
const BEFORE_RINGS = [
  { key: "followers", ...FOLLOWERS, at: 500 },
  { key: "dashboard", ...DASHBOARD, at: 1100 },
];
const AFTER_RINGS = [
  { key: "followers", ...FOLLOWERS, at: 4700 },
  { key: "managed", left: 2.8, top: 39.4, width: 47.5, height: 5.4, at: 5300 },
  { key: "dashboard", ...DASHBOARD, at: 5900 },
];

/**
 * Card 1 of Track record, told as a before → after with two real screenshots: the page as it was
 * (followers and views circled), "30 days later", then the page now with the same points circled.
 * Plays each time the card scrolls into view and resets when it leaves. With Motion off it shows the after screenshot straight away.
 */
export function GrowthCard({ active }: { active: boolean }) {
  const motion = useSite((s) => s.motion);
  const box = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = motion && active && inView;

  useEffect(() => {
    if (!playing) {
      const id = requestAnimationFrame(() => setElapsed(0));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const ms = now - start;
      setElapsed(ms);
      if (ms < T.end) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const t = motion ? elapsed : T.end;
  const showText = t >= T.textIn && t < T.afterIn + 900;
  const showAfter = t >= T.afterIn;

  return (
    <div ref={box} className="v-gr" aria-hidden>
      <div className="v-gr-shot">
        {/* BEFORE */}
        <div className="v-gr-layer" data-on={!showAfter} data-dim={showText}>
          <Image src={BEFORE_SHOT} alt="" fill sizes="(max-width: 820px) 90vw, 45vw" quality={85} style={{ objectFit: "cover" }} />
          {BEFORE_RINGS.map((r) => (
            <span
              key={r.key}
              className="v-gr-ring"
              data-on={t >= r.at}
              style={{ left: `${r.left}%`, top: `${r.top}%`, width: `${r.width}%`, height: `${r.height}%` }}
            />
          ))}
          <span className="v-mono v-gr-chip v-gr-chip-before">Before · real screenshot</span>
        </div>

        {/* AFTER */}
        <div className="v-gr-layer" data-on={showAfter}>
          <Image src={AFTER_SHOT} alt="" fill sizes="(max-width: 820px) 90vw, 45vw" quality={85} style={{ objectFit: "cover" }} />
          {AFTER_RINGS.map((r) => (
            <span
              key={r.key}
              className="v-gr-ring"
              data-on={t >= r.at}
              style={{ left: `${r.left}%`, top: `${r.top}%`, width: `${r.width}%`, height: `${r.height}%` }}
            />
          ))}
          <span className="v-mono v-gr-chip v-gr-chip-now">After · real screenshot</span>
        </div>

        {/* "30 days later" */}
        <div className="v-gr-later" data-on={showText}>
          <span>30 days later</span>
        </div>
      </div>
    </div>
  );
}
