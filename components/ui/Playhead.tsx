"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import { FPS } from "@/lib/animation/config";
import { reels } from "@/data/portfolio";

const toSeconds = (tc: string) => {
  const [h, m, s, f] = tc.split(":").map(Number);
  return h * 3600 + m * 60 + s + f / FPS;
};
const END = toSeconds("00:04:10:00");
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const fmt = (sec: number) => {
  const h = sec / 3600;
  const m = (sec % 3600) / 60;
  const s = sec % 60;
  const f = (sec % 1) * FPS;
  return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
};

/**
 * Scroll = scrubbing. A thin signal-orange playhead, a live HH:MM:SS:FF timecode and
 * the current reel name. Markers jump to each reel. Updated from gsap.ticker (no React re-render per frame).
 */
export function Playhead() {
  const barRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(1);
  const [marks, setMarks] = useState<number[]>([]);
  const tops = useRef<number[]>([]);

  useEffect(() => {
    let lastY = -1;
    let lastIdx = -1;
    const measure = () => {
      tops.current = reels.map((r) => {
        const el = document.getElementById(r.id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setMarks(tops.current.map((t) => Math.min(1, t / max)));
      lastY = -1; // re-read on the next tick with the new positions
    };
    measure();
    ScrollTrigger.addEventListener("refresh", measure);

    const secs = reels.map((r) => toSeconds(r.timecode));
    const tick = () => {
      const y = window.scrollY;
      if (y === lastY) return;
      lastY = y;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const probe = y + window.innerHeight * 0.45;
      const t = tops.current;
      let i = 0;
      for (let k = 0; k < t.length; k++) if (t[k] <= probe) i = k;
      const start = t[i];
      const end = i + 1 < t.length ? t[i + 1] : max + window.innerHeight * 0.45;
      const frac = Math.min(1, Math.max(0, (probe - start) / Math.max(1, end - start)));
      const sec = secs[i] + frac * ((i + 1 < secs.length ? secs[i + 1] : END) - secs[i]);
      if (tcRef.current) tcRef.current.textContent = fmt(y >= max - 2 ? END : sec);
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, y / max)})`;
      if (i !== lastIdx) {
        lastIdx = i;
        setCurrent(i);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ScrollTrigger.removeEventListener("refresh", measure);
    };
  }, []);

  const reel = reels[current];

  return (
    <div className="tone-aware pointer-events-none fixed inset-x-0 bottom-0 z-40" role="group" aria-label="Scroll timeline">
      <div className="px-frame mb-2 flex items-end justify-between gap-4">
        <p className="mono flex items-center gap-3 text-bone/80">
          <span className="text-signal tabular-nums" ref={tcRef} aria-hidden>
            00:00:00:00
          </span>
          <span className="hidden text-ash sm:inline" aria-live="polite">
            REEL {reel.no} · {reel.name.toUpperCase()}
          </span>
        </p>
      </div>
      <div className="relative h-[3px] w-full bg-hairline">
        <div ref={barRef} className="absolute inset-0 origin-left bg-signal" style={{ transform: "scaleX(0)" }} />
        <ol className="pointer-events-auto absolute inset-0 hidden md:block">
          {marks.map((m, i) =>
            i === 0 ? null : (
              <li key={reels[i].id} className="absolute top-1/2 -translate-y-1/2" style={{ left: `${m * 100}%` }}>
                <a
                  href={`#${reels[i].id}`}
                  className="group -ml-3 flex h-7 w-6 items-center justify-center"
                  aria-label={`Jump to reel ${reels[i].no}: ${reels[i].name}`}
                >
                  <span className="block h-2.5 w-px bg-bone/50 transition-all group-hover:h-4 group-hover:bg-signal" />
                  <span className="mono pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-panel px-2 py-1 text-[0.62rem] text-bone opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    {reels[i].no} {reels[i].name}
                  </span>
                </a>
              </li>
            ),
          )}
        </ol>
      </div>
    </div>
  );
}
