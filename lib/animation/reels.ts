"use client";

/**
 * Named scroll timelines for the server-rendered reels. Each builder receives the reel's <section>
 * and is mounted by <ReelMotion name="…" />, a tiny client island, so the reel's markup is never hydrated.
 * Shared timings live in ./config.ts.
 */
import { gsap } from "./gsap";
import { fadeUp, revealLines, type MotionCtx } from "./useSectionMotion";
import { lens } from "@/lib/lens";

type Builder = (ctx: MotionCtx) => void | (() => void);

/** REEL 02 · ORIGIN */
const originReveal: Builder = ({ root, q }) => {
  q("[data-line]").forEach((line) => revealLines(line, line, "top 78%"));
  fadeUp(q("[data-body] > *"), q("[data-body]")[0]);
  gsap.from(q("[data-reveal-header]"), { autoAlpha: 0, duration: 1, scrollTrigger: { trigger: root, start: "top 80%", once: true } });
};

/** REEL 03 · THE CRAFT: clips drop on the timeline (GSAP scrub), waveform + counters (anime.js, lazy) */
const craftBuild: Builder = ({ root, q, isDesktop }) => {
  revealLines(q("[data-title]")[0], root, "top 70%");
  fadeUp(q("[data-skill]"), q("[data-skills]")[0]);

  const tlEl = q("[data-timeline]")[0];
  const head = q("[data-playhead]")[0] as HTMLElement;
  gsap
    .timeline({
      scrollTrigger: {
        trigger: tlEl,
        start: isDesktop ? "top 85%" : "top 90%",
        end: isDesktop ? "bottom 35%" : "bottom 60%",
        scrub: 0.6,
      },
      defaults: { ease: "power2.out" },
    })
    .from(q("[data-clip]"), { yPercent: -180, autoAlpha: 0, stagger: 0.12, duration: 0.5 }, 0)
    .fromTo(head, { x: 0 }, { x: () => head.parentElement!.offsetWidth - 2, ease: "none", duration: 1.2 }, 0);

  gsap.timeline({
    scrollTrigger: {
      trigger: tlEl,
      start: "top 80%",
      once: true,
      onEnter: async () => {
        const { animate, svg } = await import("animejs");
        animate(svg.createDrawable(q("[data-wave] path") as SVGPathElement[]), {
          draw: ["0 0", "0 1"],
          ease: "inOutQuad",
          duration: 1600,
        });
      },
    },
  });
  gsap.timeline({
    scrollTrigger: {
      trigger: q("[data-stats]")[0],
      start: "top 85%",
      once: true,
      onEnter: async () => {
        const { animate } = await import("animejs");
        q("[data-count]").forEach((el) => {
          const target = Number((el as HTMLElement).dataset.count);
          const decimals = Number((el as HTMLElement).dataset.decimals ?? 0);
          const o = { v: 0 };
          animate(o, { v: target, duration: 1600, ease: "outExpo", onUpdate: () => (el.textContent = o.v.toFixed(decimals)) });
        });
      },
    },
  });
};

/** REEL 05 · THE CODE */
const codeBuild: Builder = ({ q, isDesktop }) => {
  revealLines(q("[data-l2]")[0], q("[data-l1]")[0], "top 75%");
  gsap.fromTo(
    q("[data-strike]"),
    { "--strike": 0 },
    { "--strike": 1, duration: 0.9, ease: "power3.inOut", scrollTrigger: { trigger: q("[data-l1]")[0], start: "top 70%", once: true } },
  );
  fadeUp(q("[data-chip]"), q("[data-chips]")[0]);
  fadeUp(q("[data-project]"), q("[data-projects]")[0]);
  fadeUp(q("[data-stack-group]"), q("[data-stack]")[0]);
  if (isDesktop) {
    q("[data-site]").forEach((row) =>
      gsap.timeline({
        scrollTrigger: {
          trigger: row,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (s) => s.isActive && lens.focus((row as HTMLElement).dataset.site!),
        },
      }),
    );
  }
};

/** REEL 06 · VZUALVIBE */
const vzualvibeReveal: Builder = ({ root, q }) => {
  revealLines(q("[data-title]")[0], root, "top 70%");
  fadeUp(q("[data-row]"), q("[data-rows]")[0]);
};

/** REEL 07 · PROCESS: the playhead crosses four markers */
const processScrub: Builder = ({ q, isDesktop }) => {
  const markers = q("[data-marker]");
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: isDesktop
      ? { trigger: q("[data-pin]")[0], start: "top top", end: "+=140%", pin: true, scrub: 0.6 }
      : { trigger: q("[data-steps]")[0], start: "top 75%", end: "bottom 60%", scrub: 0.6 },
  });
  tl.fromTo(q("[data-progress]"), { scaleX: isDesktop ? 0 : 1, scaleY: isDesktop ? 1 : 0 }, { scaleX: 1, scaleY: 1, duration: 1 }, 0);
  markers.forEach((m, i) => {
    const at = (i / Math.max(1, markers.length - 1)) * 0.96;
    tl.fromTo(m.querySelector("[data-dot]"), { scale: 0.6 }, { scale: 1, duration: 0.04 }, at)
      .fromTo(m.querySelector("[data-dot-on]"), { opacity: 0 }, { opacity: 1, duration: 0.04 }, at)
      .fromTo(m.querySelector("[data-copy]"), { y: 12 }, { y: 0, duration: 0.08 }, at)
      // only the large title dims while upcoming, so small text always keeps full contrast
      .fromTo(m.querySelector("[data-step-title]"), { opacity: 0.5 }, { opacity: 1, duration: 0.08 }, at);
  });
};

/** REEL 09 · STILL RENDERING */
const journeyReveal: Builder = ({ root, q }) => {
  revealLines(q("[data-title]")[0], root, "top 70%");
  fadeUp(q("[data-aspiration]"));
  gsap.fromTo(
    q("[data-line]")[0],
    { scaleY: 0 },
    { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-xp]")[0], start: "top 75%", end: "bottom 60%", scrub: true } },
  );
  q("[data-entry]").forEach((e) =>
    gsap.from(e, { autoAlpha: 0, x: -16, duration: 0.8, scrollTrigger: { trigger: e, start: "top 85%", once: true } }),
  );
  fadeUp(q("[data-edu]"), q("[data-edus]")[0]);
  gsap.fromTo(
    q("[data-photo] img"),
    { scale: 1.12 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-photo]")[0], start: "top bottom", end: "bottom top", scrub: true } },
  );
};

/** REEL 10 · END CREDITS: the roll scrolls up like a film's credits */
const creditsRoll: Builder = ({ q, isDesktop }) => {
  if (isDesktop) {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q("[data-roll-pin]")[0], start: "top top", end: "+=120%", pin: true, scrub: 0.5 },
      })
      .fromTo(q("[data-roll]"), { yPercent: 55 }, { yPercent: -55 }, 0)
      .fromTo(q("[data-streaks]"), { opacity: 0.15 }, { opacity: 0.85 }, 0)
      .fromTo(q("[data-rim] img"), { scale: 1.08 }, { scale: 1 }, 0);
  } else {
    fadeUp(q("[data-roll] > *"), q("[data-roll]")[0]);
  }
  revealLines(q("[data-cta]")[0], q("[data-cta]")[0], "top 80%");
  fadeUp(q("[data-after] > *"), q("[data-after]")[0]);
  gsap.from(q("[data-fin]"), {
    autoAlpha: 0,
    scale: 1.15,
    duration: 1.4,
    scrollTrigger: { trigger: q("[data-fin]")[0], start: "top 95%", once: true },
  });
};

export const reelBuilders = {
  origin: originReveal,
  craft: craftBuild,
  code: codeBuild,
  vzualvibe: vzualvibeReveal,
  process: processScrub,
  journey: journeyReveal,
  credits: creditsRoll,
} satisfies Record<string, Builder>;

export type ReelMotionName = keyof typeof reelBuilders;
