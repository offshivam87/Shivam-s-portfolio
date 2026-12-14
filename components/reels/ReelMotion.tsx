"use client";

import { useRef } from "react";
import { useSectionMotion } from "@/lib/animation/useSectionMotion";
import { reelBuilders, type ReelMotionName } from "@/lib/animation/reels";

/**
 * A zero-markup client island: drop it inside a server-rendered reel and it attaches
 * that reel's named GSAP timeline. The reel's own HTML stays a Server Component.
 */
export function ReelMotion({ name }: { name: ReelMotionName }) {
  const anchor = useRef<HTMLSpanElement>(null);
  useSectionMotion(anchor, reelBuilders[name]);
  return <span ref={anchor} hidden />;
}
