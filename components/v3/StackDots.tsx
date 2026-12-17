"use client";

import { useEffect, useRef, useState } from "react";
import { useSite } from "@/lib/store";

/** The words the dot matrix spells, one after another. */
const WORDS = ["NEXT.JS", "REACT", "NODE", "MONGO", "GSAP", "AI", "PREMIERE", "AFTER FX"];
const GAP = 7; // px between dots
const HOLD = 2400; // ms per word

/**
 * A dot-matrix panel for the Stack section, in the same dotted style as the globe and the process
 * icons. It spells the tools one after another; the dots near the cursor scatter and glow orange,
 * and a click jumps to the next word. Pauses off screen; with Motion off it shows a still word.
 */
export function StackDots() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useSite((s) => s.motion);
  const [word, setWord] = useState(0);
  const jump = useRef(false);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    // per dot: current brightness, current offset
    let bright = new Float32Array(0);
    let ox = new Float32Array(0);
    let oy = new Float32Array(0);
    let target = new Uint8Array(0);
    let index = 0;
    let changedAt = performance.now();
    const mouse = { x: -999, y: -999 };

    const shape = (text: string) => {
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const c = off.getContext("2d")!;
      let size = Math.floor(rows * 0.72);
      c.font = `800 ${size}px ui-sans-serif, system-ui, sans-serif`;
      while (c.measureText(text).width > cols * 0.9 && size > 6) {
        size -= 1;
        c.font = `800 ${size}px ui-sans-serif, system-ui, sans-serif`;
      }
      c.fillStyle = "#000";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(text, cols / 2, rows / 2 + 1);
      const data = c.getImageData(0, 0, cols, rows).data;
      const t = new Uint8Array(cols * rows);
      for (let i = 0; i < t.length; i++) t[i] = data[i * 4 + 3] > 110 ? 1 : 0;
      return t;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      cols = Math.max(1, Math.floor(w / GAP));
      rows = Math.max(1, Math.floor(h / GAP));
      bright = new Float32Array(cols * rows).fill(0.1);
      ox = new Float32Array(cols * rows);
      oy = new Float32Array(cols * rows);
      target = shape(WORDS[index]);
    };
    resize();

    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      if (motion && (now - changedAt > HOLD || jump.current)) {
        jump.current = false;
        index = (index + 1) % WORDS.length;
        target = shape(WORDS[index]);
        changedAt = now;
        setWord(index);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const padX = (w - (cols - 1) * GAP) / 2;
      const padY = (h - (rows - 1) * GAP) / 2;
      const R = 70;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const bx = padX + c * GAP;
          const by = padY + r * GAP;

          // ease brightness toward the current word; a little ripple from the left as it changes
          const delay = motion ? c * 6 : 0;
          const want = now - changedAt > delay ? (target[i] ? 1 : 0.1) : bright[i];
          bright[i] += (want - bright[i]) * (motion ? 0.12 : 1);

          // scatter away from the cursor
          const dx = bx - mouse.x;
          const dy = by - mouse.y;
          const d = Math.hypot(dx, dy);
          const push = d < R ? (1 - d / R) * 14 : 0;
          const tx = d > 0 ? (dx / d) * push : 0;
          const ty = d > 0 ? (dy / d) * push : 0;
          ox[i] += (tx - ox[i]) * 0.18;
          oy[i] += (ty - oy[i]) * 0.18;

          const near = d < R ? 1 - d / R : 0;
          const b = bright[i];
          if (near > 0.05) ctx.fillStyle = `rgba(255,${Math.round(90 + 150 * (1 - near))},${Math.round(31 + 200 * (1 - near))},${Math.max(b, near * 0.9)})`;
          else ctx.fillStyle = b > 0.5 ? `rgba(239,239,237,${b})` : `rgba(255,255,255,${b})`;
          const size = b > 0.5 ? 2.2 : 1.4;
          ctx.fillRect(bx + ox[i] - size / 2, by + oy[i] - size / 2, size, size);
        }
      }
      if (visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    const onClick = () => {
      if (motion) jump.current = true;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("click", onClick);

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    io.observe(el);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("click", onClick);
    };
  }, [motion]);

  return (
    <div className="v-stack-card v-stack-dots">
      <div className="v-stack-dots-head v-mono">
        <span>$ npm ls --depth=0</span>
        <span className="v-stack-dots-now">{WORDS[word].toLowerCase()}</span>
      </div>
      <canvas ref={canvas} className="v-stack-dots-canvas" aria-hidden />
      <p className="v-mono v-stack-dots-hint">hover to scatter · click for the next one</p>
    </div>
  );
}
