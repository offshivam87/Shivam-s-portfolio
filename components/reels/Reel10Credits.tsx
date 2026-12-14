import Image from "next/image";
import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { Toggles } from "@/components/ui/Toggles";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { credits, person, photos, socials } from "@/data/portfolio";
import { ContactForm } from "./credits/ContactForm";
import { PlaygroundPanel } from "./credits/PlaygroundPanel";

/**
 * REEL 10 · END CREDITS. A blue rim-lit portrait with glow-diffusion streaks at its edges,
 * credits rolling upward, then the invitation, the form, the playground and FIN.
 */
export function Reel10Credits() {

  const p = photos.credits;

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="relative outline-none">
      <ReelMotion name="credits" />
      <div data-roll-pin className="px-frame relative grid min-h-[100svh] items-center gap-10 pt-32 lg:grid-cols-2 lg:pt-0">
        {/* blue rim-lit portrait */}
        <div data-rim className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl lg:h-[78svh] lg:w-auto">
          <svg className="absolute size-0" aria-hidden>
            <filter id="streak">
              <feGaussianBlur stdDeviation="0 38" />
            </filter>
          </svg>
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width:1024px) 40vw, 90vw"
            quality={75}
            className="object-cover grayscale contrast-125 brightness-75"
            style={{ objectPosition: p.position }}
          />
          {/* rim light: a cold blue key from behind */}
          <div aria-hidden className="absolute inset-0 bg-[#1a2bff] mix-blend-color" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-transparent via-black/30 to-black/80" />
          {/* glow diffusion: vertical smears at the edges */}
          <div
            data-streaks
            aria-hidden
            className="absolute inset-0 opacity-60 mix-blend-screen"
            style={{
              maskImage: "linear-gradient(90deg, #000 0%, transparent 22%, transparent 70%, #000 100%)",
              WebkitMaskImage: "linear-gradient(90deg, #000 0%, transparent 22%, transparent 70%, #000 100%)",
            }}
          >
            <Image
              src={p.src}
              alt=""
              fill
              sizes="(min-width:1024px) 40vw, 90vw"
              quality={70}
              className="object-cover saturate-0"
              style={{ objectPosition: p.position, filter: "url(#streak) brightness(1.6)" }}
            />
            <div className="absolute inset-0 bg-[#2a5bff] mix-blend-multiply" />
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        </div>

        {/* credits roll */}
        <div className="relative overflow-hidden lg:h-[78svh]">
          <div data-roll className="flex flex-col items-center justify-center gap-7 py-10 text-center lg:h-full">
            <ReelHeader id="contact" />
            {credits.roll.map(([k, v]) => (
              <p key={k} className="flex flex-col items-center gap-1">
                <span className="mono text-ash">{k}</span>
                <span className="display text-4xl text-bone sm:text-5xl">{v}</span>
              </p>
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-24 bg-gradient-to-b from-black to-transparent lg:block" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-black to-transparent lg:block" />
        </div>
      </div>

      {/* the invitation */}
      <div className="px-frame pb-40 pt-32">
        <h2 id="contact-title" data-cta className="display text-[clamp(3.6rem,11vw,12rem)] text-bone">
          {credits.cta[0]} <em>{credits.cta[1]}</em>
        </h2>
        <div data-after className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="max-w-md text-lg text-bone/80">{credits.note}</p>
            <a
              href={`mailto:${person.email}`}
              className="display mt-8 inline-block break-all text-[clamp(1.8rem,4vw,3.4rem)] text-bone underline decoration-signal decoration-1 underline-offset-[0.2em] hover:decoration-2"
            >
              {person.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a className="mono u-link text-bone" href={s.href} target="_blank" rel="me noopener noreferrer">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticButton href="#cold-open" className="rounded-full border border-bone/30 px-5 py-3 text-sm text-bone hover:border-bone">
                Rewind ↑
              </MagneticButton>
            </div>
          </div>
          <div className="space-y-6">
            <ContactForm />
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <PlaygroundPanel />
              <Toggles className="sm:flex-col sm:items-end lg:hidden" />
            </div>
          </div>
        </div>
      </div>

      {/* last frame */}
      <footer className="px-frame flex flex-col items-center gap-6 pb-24 text-center">
        <p data-fin className="display text-[clamp(5rem,16vw,14rem)] tracking-[0.2em] text-bone">FIN</p>
        <p className="mono text-ash">
          {credits.footer} · © {credits.year} {person.name}
        </p>
      </footer>
    </section>
  );
}
