import Image from "next/image";
import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { Marquee } from "@/components/ui/Marquee";
import { education, experience, journey, photos } from "@/data/portfolio";
import { shown } from "@/lib/show";

/** REEL 09 · STILL RENDERING. Experience, education, the certificate and where I'm going: an honest interlude. */
export function Reel09Journey() {

  return (
    <section id="journey" tabIndex={-1} aria-labelledby="journey-title" className="px-frame relative py-32 outline-none">
      <ReelMotion name="journey" />
      <ReelHeader id="journey" />
      <div className="mt-16 grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="journey-title" data-title className="display text-[clamp(3rem,7vw,7rem)] text-bone">
            {journey.title[0]} <em className="text-bone/75">{journey.title[1]}</em>
          </h2>
          <p data-aspiration className="mt-8 max-w-xl text-lg text-bone/80">
            {journey.aspiration}
          </p>
        </div>
        <div data-photo className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[70svh]">
          <Image
            src={photos.journey.src}
            alt={photos.journey.alt}
            fill
            sizes="(min-width:1024px) 40vw, 100vw"
            quality={75}
            className="grade object-cover"
            style={{ objectPosition: photos.journey.position }}
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          <p className="mono absolute bottom-4 left-4 text-bone/80">Today · final-year BCA · learning three.js &amp; shaders</p>
        </div>
      </div>

      {/* currently ticker */}
      <div className="mt-20 border-y border-hairline py-4 text-2xl text-bone/80 sm:text-3xl">
        <p className="sr-only">Currently: {journey.currently.join(", ")}</p>
        <Marquee items={journey.currently.map((t) => ({ text: t, style: "italic" as const }))} speed={50} />
      </div>

      {/* experience */}
      <div className="mt-24 grid gap-16 lg:grid-cols-[1fr_1fr]">
        <div data-xp className="relative">
          <h3 className="mono text-ash">Experience</h3>
          <div aria-hidden className="absolute bottom-0 left-[3px] top-10 w-px bg-hairline" />
          <div aria-hidden data-line className="absolute bottom-0 left-[3px] top-10 w-px origin-top bg-signal" />
          <ol className="mt-6 space-y-10">
            {experience.map((x) => (
              <li key={`${x.org}-${x.role}`} data-entry className="relative pl-8">
                <span aria-hidden className="absolute left-0 top-2 size-[7px] rounded-full bg-bone" />
                <p className="mono text-ash">
                  {[shown(x.from), x.to].filter(Boolean).join(" – ")} · {x.place}
                </p>
                <h4 className="display mt-1 text-3xl text-bone sm:text-4xl">
                  {x.role} <em className="text-bone/70">· {x.org}</em>
                </h4>
                <p className="mt-2 max-w-lg text-bone/75">{x.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div data-edus>
          <h3 className="mono text-ash">Education &amp; certification</h3>
          <ul className="mt-6 space-y-4">
            {education.map((e) => (
              <li key={e.title} data-edu className="rounded-2xl border border-hairline bg-panel/70 p-6">
                <p className="loud text-sm tracking-[0.12em] text-bone">{e.title}</p>
                <p className="mt-1 text-bone/80">{e.org}</p>
                <p className="mono mt-3 normal-case tracking-normal text-ash">{e.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
