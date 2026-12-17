"use client";

import { useEffect, useRef } from "react";
import { useSite } from "@/lib/store";

export type DotIconKind = "brief" | "draft" | "polish" | "deliver";

/** The icon grid: COLS × ROWS dots, CELL px apart. Shapes are drawn in a 100 × 75 box. */
const COLS = 22;
const ROWS = 16;
const CELL = 3;
const W = COLS * CELL;
const H = ROWS * CELL;

type Dot = { x: number; y: number; u: number; v: number };

/** The outline/fill of each icon, drawn in the 100 × 75 box. */
const shapes: Record<DotIconKind, (c: CanvasRenderingContext2D) => void> = {
  // chat bubble; the three "typing" dots are animated separately
  brief: (c) => {
    c.lineWidth = 7;
    c.beginPath();
    c.roundRect(10, 6, 80, 48, 14);
    c.stroke();
    c.beginPath();
    c.moveTo(24, 52);
    c.lineTo(20, 70);
    c.lineTo(40, 52);
    c.fill();
  },
  // two tracks of clips with a cut in each
  draft: (c) => {
    c.fillRect(4, 12, 42, 18);
    c.fillRect(52, 12, 44, 18);
    c.fillRect(4, 44, 26, 18);
    c.fillRect(36, 44, 60, 18);
  },
  // a big sparkle and a small one
  polish: (c) => {
    const star = (x: number, y: number, r: number) => {
      c.beginPath();
      c.moveTo(x, y - r);
      c.quadraticCurveTo(x, y, x + r, y);
      c.quadraticCurveTo(x, y, x, y + r);
      c.quadraticCurveTo(x, y, x - r, y);
      c.quadraticCurveTo(x, y, x, y - r);
      c.fill();
    };
    star(42, 40, 34);
    star(82, 16, 14);
  },
  // an arrow going up off a base line
  deliver: (c) => {
    c.beginPath();
    c.moveTo(50, 2);
    c.lineTo(78, 32);
    c.lineTo(22, 32);
    c.fill();
    c.fillRect(42, 30, 16, 26);
    c.fillRect(10, 64, 80, 8);
  },
};

/** Sample a shape onto the dot grid. Runs once per kind. */
const cache = new Map<DotIconKind, Dot[]>();
function dotsFor(kind: DotIconKind): Dot[] {
  const hit = cache.get(kind);
  if (hit) return hit;
  const off = document.createElement("canvas");
  off.width = 100;
  off.height = 75;
  const c = off.getContext("2d")!;
  c.fillStyle = c.strokeStyle = "#000";
  shapes[kind](c);
  const data = c.getImageData(0, 0, 100, 75).data;
  const dots: Dot[] = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const u = (col + 0.5) / COLS;
      const v = (row + 0.5) / ROWS;
      const px = Math.floor(u * 100);
      const py = Math.floor(v * 75);
      if (data[(py * 100 + px) * 4 + 3] > 100) dots.push({ x: col * CELL + CELL / 2, y: row * CELL + CELL / 2, u, v });
    }
  }
  cache.set(kind, dots);
  return dots;
}

/** How bright a dot is (0–1) at time t (seconds). Each icon has its own little motion. */
const glow: Record<DotIconKind, (d: Dot, t: number) => number> = {
  brief: () => 0.75,
  // a playhead sweeps across the clips
  draft: (d, t) => {
    const head = (t * 0.45) % 1.2;
    return 0.4 + Math.max(0, 1 - Math.abs(d.u - head) * 7) * 0.6;
  },
  // light ripples out from the centre of the big sparkle
  polish: (d, t) => {
    const dist = Math.hypot(d.u - 0.42, (d.v - 0.53) * 0.75);
    return 0.45 + 0.55 * Math.max(0, Math.sin(t * 4 - dist * 14));
  },
  // a wave runs up the arrow
  deliver: (d, t) => 0.4 + 0.6 * Math.max(0, Math.sin(t * 4 + d.v * 9)),
};

/**
 * A small dot-matrix icon for a Process step, drawn on a canvas like the Track record globe.
 * Grey and still while its row is closed; orange and moving while it is open (and Motion is on).
 */
export function DotIcon({ kind, active }: { kind: DotIconKind; active: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useSite((s) => s.motion);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.width = W * dpr;
    el.height = H * dpr;
    const dots = dotsFor(kind);
    const animate = active && motion;
    let raf = 0;
    let visible = true;

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // the faint grid behind the icon
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) ctx.fillRect(col * CELL + 1, row * CELL + 1, 1, 1);

      for (const d of dots) {
        const a = active ? (animate ? glow[kind](d, t) : 0.9) : 0.32;
        ctx.fillStyle = active ? `rgba(255,90,31,${a})` : `rgba(239,239,237,${a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }

      // brief: three typing dots bouncing in turn inside the bubble
      if (kind === "brief") {
        for (let i = 0; i < 3; i++) {
          const bounce = animate ? Math.max(0, Math.sin(t * 5 - i * 0.9)) : 0;
          const x = W * (0.32 + i * 0.18);
          const y = H * 0.4 - bounce * 3;
          ctx.fillStyle = active ? `rgba(255,255,255,${0.55 + bounce * 0.45})` : "rgba(239,239,237,0.32)";
          ctx.beginPath();
          ctx.arc(x, y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // draft: the playhead line itself
      if (kind === "draft" && animate) {
        const x = ((t * 0.45) % 1.2) * W;
        if (x <= W) {
          ctx.fillStyle = "rgba(255,255,255,0.9)";
          for (let row = 0; row < ROWS; row++) ctx.fillRect(x - 0.6, row * CELL + 0.9, 1.2, 1.2);
        }
      }

      if (animate && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    io.observe(el);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [kind, active, motion]);

  return <canvas ref={canvas} className="v-acc-icon" style={{ width: W, height: H }} aria-hidden />;
}
