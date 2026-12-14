"use client";

import { useSyncExternalStore } from "react";
import { sites } from "@/data/portfolio";

/** Which live-site screenshot the glass cube is showing. Rows (server-rendered) drive it. */
export const lensSites = sites.filter((s) => s.screenshot);

let index = 0;
const subs = new Set<() => void>();

export const lens = {
  focus(name: string) {
    const i = lensSites.findIndex((s) => s.name === name);
    if (i < 0 || i === index) return;
    index = i;
    subs.forEach((f) => f());
  },
};

export function useLensIndex() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => index,
    () => 0,
  );
}
