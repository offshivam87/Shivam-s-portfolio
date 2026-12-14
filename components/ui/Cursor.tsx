"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/animation/gsap";
import { useSite } from "@/lib/store";

type Mode = "dot" | "ring" | "play";

/**
 * Small orange dot. Over links/buttons it becomes a thin ring, over videos a "PLAY" label.
 * Elements opt in with data-cursor="play". Desktop fine pointers only.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("dot");
  const touch = useSite((s) => s.touch);

  useEffect(() => {
    if (touch || !ref.current) return;
    const el = ref.current;
    document.documentElement.classList.add("has-cursor");
    const xTo = gsap.quickTo(el, "x", { duration: 0.25, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.25, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.opacity = "1";
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-cursor='play']")) setMode("play");
      else if (t.closest("a, button, [role='button'], label, select")) setMode("ring");
      else setMode("dot");
    };
    const leave = () => (el.style.opacity = "0");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [touch]);

  if (touch) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="tone-aware cursor pointer-events-none fixed left-0 top-0 z-[100] opacity-0"
    >
      <div
        className={[
          "flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-300 ease-[var(--ease-cut)]",
          mode === "dot" && "size-2.5 bg-signal",
          mode === "ring" && "size-10 border border-bone bg-transparent",
          mode === "play" && "size-20 bg-bone",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {mode === "play" && <span className="mono text-[0.62rem] font-medium text-black">Play</span>}
      </div>
    </div>
  );
}
