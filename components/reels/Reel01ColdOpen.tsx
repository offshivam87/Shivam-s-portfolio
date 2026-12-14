import Image from "next/image";
import { person, photos } from "@/data/portfolio";
import { HeroIntro } from "./hero/HeroIntro";

/**
 * REEL 01 · COLD OPEN
 * Warm paper, a giant first name in soft taupe, and a sticker-style cut-out portrait
 * standing in front of it. "Hello I'm…" on the left, roles on the right.
 * Everything is server-rendered; the cut-out is the LCP image. HeroIntro adds the motion.
 */
export function Reel01ColdOpen() {
  const p = photos.cutout;
  return (
    <section
      id="cold-open"
      aria-labelledby="hero-title"
      tabIndex={-1}
      className="tone-light relative isolate min-h-[100svh] overflow-hidden font-pop outline-none"
      style={{ background: "#f2e8de" }}
    >
      {/* the giant name, behind the portrait (decorative: the real h1 is below) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[38svh] -z-10 select-none overflow-hidden text-center landscape:top-[17svh]"
      >
        <p
          data-hero-name
          className="text-[clamp(5.5rem,min(29vw,50svh),30rem)] font-semibold leading-[0.82] tracking-[-0.075em] text-[#a4988b]"
        >
          {person.firstName}
        </p>
      </div>

      {/* the portrait: centring lives on this wrapper, GSAP only moves the inner box */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[56svh] justify-center landscape:h-[64svh] landscape:pl-[6vw]">
        <div data-hero="photo" className="relative h-full shrink-0" style={{ aspectRatio: `${p.width} / ${p.height}` }}>
          <Image
            data-hero-img
            src={p.src}
            alt={p.alt}
            fill
            preload
            fetchPriority="high"
            loading="eager"
            quality={80}
            sizes="(min-width: 640px) 90vw, 200vw"
            className="hero-cutout object-contain object-bottom drop-shadow-[0_18px_30px_rgba(74,68,62,0.18)]"
          />
        </div>
      </div>

      {/* soft floor: the portrait melts into the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[16svh] bg-gradient-to-t from-[#f2e8de] to-transparent"
      />

      {/* intro, left */}
      <div
        data-hero="intro"
        className="px-frame absolute left-0 top-[11svh] landscape:bottom-[14svh] landscape:top-auto"
      >
        <p className="text-[clamp(1.4rem,2.2vw,2rem)] font-semibold leading-tight tracking-[-0.04em] text-[#4a443e]">
          Hello I&apos;m
        </p>
        <h1
          id="hero-title"
          className="text-[clamp(2.2rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#0b0b0b]"
        >
          {person.firstName} {person.lastName}
          <span className="sr-only">, video editor and web developer</span>
        </h1>
        <p className="mt-2 text-[0.95rem] leading-snug tracking-[-0.02em] text-[#4a443e] sm:text-base">
          I cut stories.
          <br />
          Then I code them.
        </p>
        <a
          href="#work"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-5 py-2.5 text-sm font-medium text-[#f2e8de] transition-colors hover:bg-signal hover:text-black"
        >
          See my work <span aria-hidden>↓</span>
        </a>
      </div>

      {/* roles, right (desktop) */}
      <ul
        data-hero="roles"
        className="px-frame absolute bottom-[14svh] right-0 hidden text-right text-[clamp(1rem,1.4vw,1.25rem)] font-medium leading-snug tracking-[-0.03em] text-[#4a443e] lg:landscape:block"
      >
        <li>Video Editor</li>
        <li>Motion Designer</li>
        <li className="text-[#0b0b0b]">Web Developer</li>
        <li className="mt-3 text-sm font-normal text-[#8a8077]">{person.locationShort}</li>
      </ul>

      <HeroIntro />
    </section>
  );
}
