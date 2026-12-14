"use client";

import { useEffect, useState, type RefObject } from "react";

/** IntersectionObserver as a hook. `once` keeps it true after the first hit (for lazy mounting). */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = "0px", once = false }: { rootMargin?: string; once?: boolean } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (once && e.isIntersecting) io.disconnect();
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}

/** Resolve after the browser is idle (or a timeout), so heavy chunks never compete with first paint. */
export function whenIdle(timeout = 1200) {
  return new Promise<void>((resolve) => {
    if (typeof window === "undefined") return resolve();
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => resolve(), { timeout });
    else window.setTimeout(resolve, 200);
  });
}
