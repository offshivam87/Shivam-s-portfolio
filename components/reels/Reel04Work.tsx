"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useMounted } from "@/lib/useMounted";
import { motion } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";
import { useSectionMotion } from "@/lib/animation/useSectionMotion";
import { hardCut } from "@/lib/animation/cut";
import { ease } from "@/lib/animation/config";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { work, type WorkCategory, type WorkItem } from "@/data/portfolio";
import { WorkCard } from "./work/WorkCard";
import { CaseModal } from "./work/CaseModal";

const filters: { id: "all" | WorkCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "edits", label: "Edits" },
  { id: "motion", label: "Motion" },
];

/**
 * REEL 04 · HARD CUT: WORK
 * White flash → full-bleed Render Blue. Giant vertical WORK on the left, projects slide sideways
 * (pinned, desktop only), titles scramble into place, numbered pagination, case view on click.
 * Phones get a vertical grid instead of horizontal pinning.
 */
export function Reel04Work() {
  const root = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<"all" | WorkCategory>("all");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const [active, setActive] = useState(0);
  const mounted = useMounted();
  const pinST = useRef<ScrollTrigger | null>(null);
  const items = useMemo(() => (filter === "all" ? work : work.filter((w) => w.category === filter)), [filter]);

  // The cut itself always runs (with Motion off it is a colour change without the flash).
  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: root.current,
        start: "top 50%",
        end: "bottom 50%",
        refreshPriority: -1,
        onToggle: (self) => hardCut(self.isActive ? "blue" : "black"),
      });
    },
    { scope: root },
  );

  useSectionMotion(
    root,
    ({ q, isDesktop }) => {
      gsap.from(q("[data-work-word]"), {
        xPercent: -30,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 40%", toggleActions: "play none none reverse" },
      });

      const scramble = (el: Element, st: ScrollTrigger.Vars) =>
        gsap.to(el, {
          duration: 1.1,
          scrambleText: { text: el.textContent ?? "", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/", speed: 0.6, revealDelay: 0.25 },
          scrollTrigger: { ...st, once: true },
        });

      if (isDesktop) {
        const track = q("[data-track]")[0] as HTMLElement;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const i = Math.round(self.progress * (items.length - 1));
              setActive((a) => (a === i ? a : i));
            },
          },
        });
        pinST.current = tween.scrollTrigger ?? null;
        q("[data-card]").forEach((card) => {
          scramble(card.querySelector("[data-scramble]")!, { trigger: card, containerAnimation: tween, start: "left 88%" });
          gsap.from(card, {
            yPercent: 8,
            autoAlpha: 0.2,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 100%", end: "left 70%", scrub: true },
          });
        });
      } else {
        pinST.current = null;
        q("[data-card]").forEach((card) => {
          scramble(card.querySelector("[data-scramble]")!, { trigger: card, start: "top 85%" });
          gsap.from(card, { autoAlpha: 0, y: 30, duration: 0.8, scrollTrigger: { trigger: card, start: "top 92%", once: true } });
        });
      }
      return () => {
        pinST.current = null;
      };
    },
    [filter],
  );

  const jump = useCallback(
    (i: number) => {
      const st = pinST.current;
      if (!st) return;
      const y = st.start + (i / Math.max(1, items.length - 1)) * (st.end - st.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    },
    [items.length],
  );

  return (
    <section
      ref={root}
      id="work"
      tabIndex={-1}
      aria-labelledby="work-title"
      className="relative text-bone outline-none"
    >
      <div data-pin className="relative flex flex-col lg:h-[100svh] lg:overflow-hidden">
        {/* giant vertical WORK, pinned at the left edge */}
        <div
          aria-hidden
          data-work-word
          className="loud pointer-events-none absolute left-0 top-0 hidden h-full select-none items-center text-[19svh] leading-none tracking-[0.18em] text-bone lg:flex"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          WORK
        </div>

        <div className="px-frame relative z-10 pt-24 lg:pl-[16svh] lg:pt-24">
          <ReelHeader id="work" tone="bone" />
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-title" className="display text-[clamp(3rem,6vw,5.5rem)]">
              The <em>reel.</em>
            </h2>
            <div role="tablist" aria-label="Filter work" className="flex gap-1 rounded-full border border-bone/25 p-1">
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => {
                    setFilter(f.id);
                    setActive(0);
                  }}
                  className="mono relative rounded-full px-4 py-2 text-bone"
                >
                  {filter === f.id && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-bone"
                      transition={{ duration: 0.4, ease: ease.css }}
                    />
                  )}
                  <span className={`relative ${filter === f.id ? "text-render" : ""}`}>
                    {f.label} <span>{f.id === "all" ? work.length : work.filter((w) => w.category === f.id).length}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          data-track
          className="px-frame relative z-[1] mt-10 grid grid-cols-2 gap-x-4 gap-y-10 pb-28 sm:grid-cols-3 lg:mt-0 lg:flex lg:flex-1 lg:items-center lg:gap-10 lg:pb-0 lg:pl-[22svh] lg:pr-[12vw] [&>[data-aspect='16/9']]:col-span-2 lg:[&>[data-aspect='16/9']]:col-span-1"
        >
          {items.map((item, i) => (
            <WorkCard key={item.slug} item={item} index={i} onOpen={setOpen} />
          ))}
        </div>

        {/* numbered pagination (desktop) */}
        <nav aria-label="Projects" className="px-frame absolute bottom-12 right-0 z-10 hidden gap-1 lg:flex">
          {items.map((it, i) => (
            <button
              key={it.slug}
              type="button"
              onClick={() => jump(i)}
              aria-label={`${String(i + 1).padStart(2, "0")}: go to project “${it.title}”`}
              aria-current={i === active ? "true" : undefined}
              className={`mono rounded-full px-2 py-1 text-[0.62rem] transition-colors ${i === active ? "bg-bone text-render" : "text-bone/60 hover:text-bone"}`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </nav>
      </div>

      {mounted && <CaseModal item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
