"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { gsap } from "@/lib/animation/gsap";

/**
 * Canvases use frameloop="never" and are advanced from gsap.ticker,
 * so the whole site runs on ONE requestAnimationFrame loop. Off screen = not rendered at all.
 */
export function TickerDriver({ active }: { active: boolean }) {
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    if (!active) return;
    const tick = () => advance(performance.now());
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [active, advance]);
  return null;
}
