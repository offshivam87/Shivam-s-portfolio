"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/animation/gsap";
import { store } from "@/lib/store";

const faces = [
  { glyph: "Pr", name: "PREMIERE", color: "#A574F4", r: "rotateY(0deg)" },
  { glyph: "Ae", name: "AFTER FX", color: "#FF5A1F", r: "rotateY(90deg)" },
  { glyph: "</>", name: "REACT", color: "#82AAFF", r: "rotateY(180deg)" },
  { glyph: "{ }", name: "NODE.JS", color: "#A5E075", r: "rotateY(-90deg)" },
  { glyph: "N", name: "NEXT.JS", color: "#EFEFED", r: "rotateX(90deg)" },
  { glyph: "DB", name: "MONGODB", color: "#FFB86B", r: "rotateX(-90deg)" },
];

/**
 * The interactive object: a glass cube of my tools. It spins on its own, faster on hover
 * (and its faces push apart); drag it to throw it around. Motion off: it only moves when dragged.
 */
export function ToolCube() {
  const wrap = useRef<HTMLDivElement>(null);
  const cube = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current!;
    let rx = -22;
    let ry = -30;
    let vx = 0;
    let vy = 0;
    let hover = false;
    let drag: { x: number; y: number } | null = null;

    const tick = (_t: number, dt: number) => {
      const auto = store.get().motion ? (hover ? 120 : 26) : 0; // deg per second
      if (!drag) {
        ry += vy + (auto * dt) / 1000;
        rx += vx;
        vx *= 0.94;
        vy *= 0.94;
        rx += (-22 - rx) * 0.02; // settle back to the resting tilt
      }
      cube.current!.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    gsap.ticker.add(tick);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      ry += dx * 0.6;
      rx -= dy * 0.6;
      vy = dx * 0.6;
      vx = -dy * 0.6;
    };
    const up = () => (drag = null);
    const enter = () => (hover = true);
    const leave = () => (hover = false);

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      gsap.ticker.remove(tick);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div
        ref={wrap}
        className="v-cube-wrap"
        role="img"
        aria-label="A cube of the tools I use: Premiere Pro, After Effects, React, Node.js, Next.js and MongoDB"
      >
        <div ref={cube} className="v-cube" style={{ transform: "rotateX(-22deg) rotateY(-30deg)" }}>
          {faces.map((f) => (
            <div key={f.name} className="v-face" style={{ color: f.color, ["--r" as string]: f.r }}>
              {f.glyph}
              <span>{f.name}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="v-cube-hint" aria-hidden>
        DRAG ME · HOVER TO SPIN ↺
      </p>
    </>
  );
}
