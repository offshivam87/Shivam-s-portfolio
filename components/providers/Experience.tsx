"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import { store, useSite } from "@/lib/store";

/**
 * The one animation backbone:
 * - ONE requestAnimationFrame loop: gsap.ticker drives Lenis (and the R3F canvases, see LazyCanvas).
 * - Lenis → ScrollTrigger.update on every scroll.
 * - Detects reduced motion, touch and low-power devices, and the visitor's saved toggles.
 */
export function Experience({ children }: { children: ReactNode }) {
  const motion = useSite((s) => s.motion);
  const rolled = useSite((s) => s.rolled);
  const lenisRef = useRef<LenisRef>(null);

  // Environment detection (runs once, client only)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saved = localStorage.getItem("motion");
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    const lowPower =
      !webgl || (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) <= 2;
    store.set({
      motion: saved ? saved === "on" : !reduce,
      touch,
      lowPower,
    });

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem("motion")) store.set({ motion: !e.matches });
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // Reflect the setting on <html> so CSS can react too.
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);

  // Lenis runs from GSAP's ticker: a single RAF loop.
  useEffect(() => {
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);

  const lenis = useLenis(() => ScrollTrigger.update());

  // Freeze scrolling until the loader rolls the film.
  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", !rolled);
    if (rolled) lenis?.start();
    else lenis?.stop();
  }, [rolled, lenis]);

  // Refresh trigger positions once fonts, images and the loader have settled.
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    void document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);
  useEffect(() => {
    if (rolled) requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [rolled, motion]);

  // Smooth anchor links (#work, #contact …) through Lenis when it is active.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
      if (!target) return;
      e.preventDefault();
      const l = lenisRef.current?.lenis;
      if (l) l.scrollTo(target, { duration: 1.4 });
      else target.scrollIntoView({ behavior: store.get().motion ? "smooth" : "auto" });
      history.replaceState(null, "", id);
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {motion && (
        <ReactLenis
          root
          ref={lenisRef}
          options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: false }}
        />
      )}
      {children}
    </>
  );
}
