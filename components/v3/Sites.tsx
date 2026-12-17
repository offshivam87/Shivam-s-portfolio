"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { sites, vzualvibe } from "@/data/portfolio";
import { useSite } from "@/lib/store";

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

function Chrome({ url, dark }: { url: string; dark?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 16px",
        borderBottom: `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(11,11,12,.07)"}`,
      }}
    >
      <span className="v-dot" style={{ width: 10, height: 10, background: "#FF5F57" }} />
      <span className="v-dot" style={{ width: 10, height: 10, background: "#FEBC2E" }} />
      <span className="v-dot" style={{ width: 10, height: 10, background: "#28C840" }} />
      <span className="v-url" style={dark ? { background: "#1B1B1E" } : undefined}>
        🔒 {url}
      </span>
    </div>
  );
}

/**
 * (03) CLIENT WEBSITES. On desktop with motion on, the section pins and the cards slide right to
 * left as you scroll; after the last card the pin lets go. Phones, touch and Motion off get a normal
 * swipeable row with scroll-snap instead.
 */
export function Sites({ label }: { label: string }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const motion = useSite((s) => s.motion);
  const total = sites.length;

  useGSAP(
    () => {
      if (!motion) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 821px) and (min-height: 640px) and (hover: hover)", () => {
        root.current!.dataset.pinned = "true";
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        let last = -1;

        const scroller = scrollerRef.current!;
        const cards = gsap.utils.toArray<HTMLElement>(".v-site, .v-site-end", el);

        // 1 · ENTRY: the cards are already sliding in from the right while the section scrolls up
        //     into view, at the same speed the pinned slide uses, so there is no "snap" at the pin.
        gsap.fromTo(
          scroller,
          { x: () => window.innerHeight },
          {
            x: 0,
            ease: "none",
            immediateRender: true,
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true },
          },
        );

        // 2 · PINNED: the track crosses the screen, one scrolled pixel = one pixel sideways.
        const slide = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.min(total, Math.floor(self.progress * total) + 1);
              if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.2, self.progress)})`;
              if (i !== last && counter.current) {
                counter.current.textContent = pad(i);
                last = i;
              }
            },
          },
        });

        // 3 · EXIT: after the pin lets go the cards keep drifting left as the page moves on.
        gsap.fromTo(
          scroller,
          { x: 0 },
          {
            x: () => -window.innerHeight * 0.5,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              // numbers, not "bottom bottom": the pin spacer would make that fire at the pin start
              start: () => slide.scrollTrigger!.end,
              end: () => slide.scrollTrigger!.end + window.innerHeight,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        // cards float at different heights as they cross, like a loose film strip
        cards.forEach((card, i) => {
          const lift = i % 2 ? 36 : -28;
          gsap.fromTo(
            card,
            { y: -lift, rotate: i % 2 ? 1.2 : -1.2 },
            {
              y: lift,
              rotate: i % 2 ? -0.8 : 0.8,
              ease: "none",
              scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        // each screenshot drifts inside its frame, for depth
        gsap.utils.toArray<HTMLElement>("[data-drift]", root.current).forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: 5 },
            {
              xPercent: -5,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
            },
          );
        });

        // scroll speed leans the cards a little, and they settle back when you stop
        const lean = { v: 0 };
        const setLean = gsap.quickSetter(cards, "skewX", "deg");
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: () => slide.scrollTrigger!.end + window.innerHeight,
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-5, 5, self.getVelocity() / -400);
            if (Math.abs(v) > Math.abs(lean.v)) {
              lean.v = v;
              gsap.to(lean, { v: 0, duration: 0.8, ease: "power3", overwrite: true, onUpdate: () => setLean(lean.v) });
            }
          },
        });

        return () => {
          if (root.current) root.current.dataset.pinned = "false";
        };
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [motion], revertOnUpdate: true },
  );

  return (
    <section
      id="sites"
      ref={root}
      className="v-sites v-dots v-rule"
      data-pinned="false"
    >
      <div className="v-sites-head">
        <div>
          <p className="v-eyebrow">{label} Client websites</p>
          <h2 className="v-h2">
            Shipped to <span style={{ color: "var(--v-orange)" }}>production.</span>
          </h2>
        </div>
        <div className="v-sites-count" style={{ textAlign: "right" }}>
          <p className="v-mono" style={{ margin: 0, fontSize: 44, letterSpacing: "-0.02em" }} aria-hidden>
            <span ref={counter} style={{ color: "var(--v-orange)" }}>
              01
            </span>
            <span style={{ color: "#A9AAB0" }}> / {pad(total)}</span>
          </p>
          <div className="v-progress" aria-hidden>
            <span ref={bar} />
          </div>
          <p className="v-eyebrow" style={{ margin: 0 }}>
            <span className="v-when-pinned">Keep scrolling · cards slide →</span>
            <span className="v-when-free">Swipe for more →</span>
          </p>
        </div>
      </div>

      <div ref={scrollerRef} className="v-sites-scroller">
        <div ref={track} className="v-sites-track">
          {sites.map((s, i) =>
            s.live && s.screenshot ? (
              <article key={s.name} className="v-site">
                <Chrome url={host(s.live)} />
                <div className="v-site-shot">
                  <Image
                    data-drift
                    src={s.screenshot}
                    alt={`${s.name} website homepage`}
                    fill
                    sizes="(max-width: 820px) 90vw, 820px"
                    quality={70}
                  />
                </div>
                <div className="v-site-body">
                  <span className="v-mono" style={{ fontSize: 28, color: "var(--v-orange)", lineHeight: 1 }}>
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: "-0.04em" }}>{s.name}</h3>
                    <p style={{ margin: "4px 0 12px", fontSize: 14, lineHeight: 1.5, color: "var(--v-mute)" }}>
                      {s.kind} · {s.description}
                    </p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {s.stack.map((t) => (
                        <span key={t} className="v-chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
                    <span className="v-mono" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11 }}>
                      <span className="v-dot" style={{ width: 8, height: 8, background: "var(--v-green)" }} />
                      READY
                    </span>
                    <a className="v-btn" href={s.live} target="_blank" rel="noopener noreferrer">
                      Visit live ↗
                    </a>
                  </div>
                </div>
              </article>
            ) : (
              <article key={s.name} className="v-site" style={{ background: "var(--v-ink)", color: "#FAFAF8" }}>
                <Chrome url={s.live ? host(s.live) : s.repo ? `${s.repo.split("/").pop()}.vercel.app` : s.name} dark />
                <div
                  className="v-site-shot"
                  style={{ display: "grid", placeItems: "center", background: "radial-gradient(60% 70% at 50% 40%, rgba(255,90,31,.25), rgba(11,11,12,0))" }}
                >
                  <div style={{ textAlign: "center" }}>
                    <p style={{ margin: 0, fontSize: "clamp(48px, 6.4vw, 92px)", fontWeight: 700, letterSpacing: "-0.06em" }}>{s.name}</p>
                    <p className="v-mono" style={{ margin: "6px 0 0", fontSize: 12, letterSpacing: ".16em", color: "var(--v-orange)" }}>
                      {s.live ? "●" : "● RE-DEPLOYING ·"} {vzualvibe.mission.toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="v-site-body">
                  <span className="v-mono" style={{ fontSize: 28, color: "var(--v-orange)", lineHeight: 1 }}>
                    {pad(i + 1)}
                  </span>
                  <div>
                    <h3 style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: "-0.04em" }}>{s.name}</h3>
                    <p style={{ margin: "4px 0 12px", fontSize: 14, lineHeight: 1.5, color: "#A9AAB0" }}>
                      {s.kind} · {s.description}
                    </p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {s.stack.map((t) => (
                        <span key={t} className="v-chip" style={{ borderColor: "rgba(255,255,255,.18)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12 }}>
                    <span className="v-mono" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11 }}>
                      <span className="v-dot" style={{ width: 8, height: 8, background: s.live ? "var(--v-green)" : "#FEBC2E" }} />
                      {s.live ? "LIVE" : "BUILDING"}
                    </span>
                    {s.live ? (
                      <a className="v-btn" href={s.live} target="_blank" rel="noopener noreferrer" style={{ background: "#FAFAF8", color: "#0B0B0C" }}>
                        Visit live ↗
                      </a>
                    ) : s.repo ? (
                      <a className="v-btn" href={s.repo} target="_blank" rel="noopener noreferrer" style={{ background: "#FAFAF8", color: "#0B0B0C" }}>
                        Code ↗
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ),
          )}
          <a className="v-site-end" href="https://github.com/offshivam87" target="_blank" rel="noopener noreferrer">
            <span className="v-mono" style={{ fontSize: 12, letterSpacing: ".14em" }}>
              END OF REEL
            </span>
            <span style={{ fontSize: "clamp(44px, 4.4vw, 64px)", fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.95 }}>
              More
              <br />
              on GitHub ↗
            </span>
            <span className="v-mono" style={{ fontSize: 12, letterSpacing: ".12em" }}>
              GITHUB.COM/OFFSHIVAM87
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
