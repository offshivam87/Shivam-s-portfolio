"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import { person, workflow } from "@/data/portfolio";
import { useSite } from "@/lib/store";
import { DotIcon } from "./DotIcon";

const pad3 = (n: number) => `(${String(n).padStart(3, "0")})`;

/**
 * (06) PROCESS. "From brief to deploy" as a dark card that grows to the full width as it arrives. On
 * desktop with motion on it pins, and scrolling opens the steps one by one; afterwards the card
 * shrinks back. Phones, touch and Motion off get the same card with tap-to-open rows.
 */
export function Process({ label }: { label: string }) {
  const root = useRef<HTMLElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const motion = useSite((s) => s.motion);
  const [open, setOpen] = useState(0);
  const steps = workflow;

  useGSAP(
    () => {
      if (!motion) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 821px) and (min-height: 640px) and (hover: hover)", () => {
        const el = root.current!;
        el.dataset.pinned = "true";
        const small = "inset(28px 40px 28px 40px round 32px)";
        const full = "inset(0px 0px 0px 0px round 0px)";
        const count = steps.length;
        const distance = () => window.innerHeight * 0.55 * count;

        // grows to full bleed while it scrolls into place
        gsap.fromTo(
          backdrop.current,
          { clipPath: small },
          { clipPath: full, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "top top", scrub: true } },
        );

        // pinned: each slice of the scroll opens the next step
        const pin = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => setOpen(Math.min(count - 1, Math.floor(self.progress * count))),
          },
        });
        pin.to({}, { duration: 1 });

        // and shrinks back as the page moves on
        gsap.fromTo(
          backdrop.current,
          { clipPath: full },
          {
            clipPath: small,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              start: () => pin.scrollTrigger!.end,
              end: () => pin.scrollTrigger!.end + window.innerHeight * 0.6,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          delete el.dataset.pinned;
          gsap.set(backdrop.current, { clearProps: "clipPath" });
        };
      });
    },
    { scope: root, dependencies: [motion], revertOnUpdate: true },
  );

  return (
    <section id="process" ref={root} className="v-acc" aria-labelledby="process-title">
      <div ref={backdrop} className="v-acc-bg" aria-hidden />
      <div className="v-acc-in">
        <p className="v-acc-eyebrow">
          <span aria-hidden className="v-acc-plus">+</span> {label} How a project runs
        </p>
        <h2 id="process-title" className="v-acc-title">
          From <span className="v-acc-pill">brief</span> to <span style={{ color: "var(--v-orange)" }}>deploy.</span>
          <sup>({steps.length})</sup>
        </h2>

        <ol className="v-acc-list">
          {steps.map((s, i) => {
            const isOpen = i === open;
            return (
              <li key={s.step} className="v-acc-row" data-open={isOpen}>
                <button
                  type="button"
                  className="v-acc-row-head"
                  aria-expanded={isOpen}
                  aria-controls={`process-step-${i}`}
                  onClick={() => setOpen(i)}
                >
                  <span className="v-mono v-acc-row-no">{pad3(i + 1)}</span>
                  <span className="v-acc-iconbox" aria-hidden>
                    <DotIcon kind={s.icon} active={isOpen} />
                  </span>
                  <span className="v-acc-row-title">{s.step}</span>
                </button>
                <div id={`process-step-${i}`} className="v-acc-row-body" role="region" aria-label={s.step}>
                  <div>
                    <div className="v-acc-row-grid">
                      <p className="v-acc-row-text">{s.line}</p>
                      <div>
                        <p className="v-acc-row-label">{s.tagLabel}</p>
                        <ul className="v-acc-tags">
                          {s.tags.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="v-acc-foot v-mono">
        <span>Videos and websites · brief → first draft → polish → deliver</span>
        <span>{person.status}</span>
      </div>
    </section>
  );
}
