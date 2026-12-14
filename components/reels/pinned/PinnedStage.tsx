"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/lib/animation/gsap";
import { useSectionMotion } from "@/lib/animation/useSectionMotion";
import { useInView } from "@/lib/useInView";
import { useSite } from "@/lib/store";
import { Marquee } from "@/components/ui/Marquee";
import { origin, photos } from "@/data/portfolio";

const DotWave = dynamic(() => import("@/components/three/DotWave"), { ssr: false });

/**
 * The portrait that stays in frame through Origin and The Craft, while the world behind it changes:
 * bronze dot-wave field → marquee → a cooler grade as the timeline builds.
 */
export function PinnedStage() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useSite((s) => s.motion);
  const lowPower = useSite((s) => s.lowPower);
  const near = useInView(root, { rootMargin: "400px", once: true });
  const visible = useInView(root);
  const use3D = motion && !lowPower;

  useSectionMotion(root, ({ q }) => {
    const wrap = root.current!.parentElement!; // spans both reels
    const tl = gsap.timeline({
      scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
      defaults: { ease: "none" },
    });
    tl.fromTo(q("[data-portrait]"), { yPercent: 6, scale: 0.94 }, { yPercent: -4, scale: 1 }, 0)
      .fromTo(q("[data-field]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0)
      .to(q("[data-field]"), { autoAlpha: 0.25, duration: 0.3 }, 0.55)
      .fromTo(q("[data-cool]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.5)
      .fromTo(q("[data-stage-marquee]"), { xPercent: 4 }, { xPercent: -6, duration: 1 }, 0);
  });

  return (
    <div ref={root} className="sticky top-0 h-[100svh] overflow-hidden">
      {/* bronze dot field */}
      <div data-field className="absolute inset-0">
        {use3D && near ? (
          <DotWave active={visible} />
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: "radial-gradient(var(--bronze) 1.2px, transparent 1.8px)",
              backgroundSize: "15px 15px",
              maskImage: "radial-gradient(70% 60% at 50% 55%, #000 30%, transparent 80%)",
            }}
          />
        )}
      </div>

      {/* giant mixed marquee behind the portrait */}
      <div data-stage-marquee className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(4rem,13vw,12rem)] leading-none text-bone opacity-[0.18]">
        <Marquee items={origin.marquee} speed={55} />
      </div>

      {/* the portrait */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          data-portrait
          className="relative h-[72svh] w-[min(78vw,460px)] opacity-40 lg:opacity-100"
          style={{
            maskImage: "radial-gradient(62% 58% at 50% 42%, #000 55%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(62% 58% at 50% 42%, #000 55%, transparent 100%)",
          }}
        >
          <Image
            src={photos.origin.src}
            alt={photos.origin.alt}
            fill
            sizes="(min-width: 1024px) 460px, 78vw"
            quality={80}
            className="grade object-cover"
            style={{ objectPosition: photos.origin.position }}
          />
          {/* cooler grade for The Craft */}
          <div data-cool aria-hidden className="absolute inset-0 bg-[#0b1440] opacity-0 mix-blend-color" />
        </div>
      </div>
    </div>
  );
}
