import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { craft } from "@/data/portfolio";

// Where each skill clip lands on the fake timeline (percent of the track).
const layout: Record<string, { left: number; width: number }> = {
  Cutting: { left: 2, width: 22 },
  "Pacing & hooks": { left: 25, width: 18 },
  Color: { left: 44, width: 30 },
  Captions: { left: 8, width: 26 },
  "Motion graphics": { left: 48, width: 34 },
  "Sound design": { left: 2, width: 0 }, // the waveform carries this one
};

// A deterministic waveform (one SVG path, so SSR and client match and the DOM stays small).
const wave = Array.from({ length: 140 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11) + Math.sin(i * 1.7) * 0.25);
  const h = Math.round(2 + v * 15);
  return `M${i * 5 + 2} ${20 - h}V${20 + h}`;
}).join("");

/**
 * REEL 03 · THE CRAFT. An editing timeline builds under the pinned portrait as you scroll:
 * clips drop onto tracks (GSAP scrub), the waveform draws itself (anime.js), counters land (anime.js).
 */
export function Reel03Craft() {

  return (
    <section
     
      id="craft"
      tabIndex={-1}
      aria-labelledby="craft-title"
      className="px-frame relative z-10 min-h-[200svh] pt-[20svh] outline-none"
    >
      <ReelMotion name="craft" />
      <ReelHeader id="craft" />
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_minmax(0,460px)_1fr]">
        <h2 id="craft-title" data-title className="display text-[clamp(3rem,7vw,7rem)] text-bone">
          {craft.title[0]} <em className="text-bone/75">{craft.title[1]}</em>
        </h2>
        <div aria-hidden className="hidden lg:block" />
        <div data-skills className="self-end">
          <p className="mono text-ash">What I do on the timeline</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {craft.skills.map((s) => (
              <li key={s} data-skill className="rounded-full border border-hairline bg-black/50 px-3 py-1.5 text-sm text-bone/85 backdrop-blur">
                {s}
              </li>
            ))}
          </ul>
          <p className="mono mt-6 text-ash">
            Tools: <span className="text-bone/80">{craft.tools.edit.join(" · ")}</span>
          </p>
        </div>
      </div>

      {/* The timeline */}
      <div
        data-timeline
        className="glass relative mt-[30svh] overflow-hidden rounded-2xl p-3 sm:p-5"
        role="img"
        aria-label={`An editing timeline with clips for: ${craft.clips.map((c) => c.label).join(", ")}`}
      >
        <div className="mono flex items-center justify-between text-[0.62rem] text-ash">
          <span>Sequence 01 — Shivam_Mishra_FINAL_v12</span>
          <span className="hidden sm:inline">24 fps · 1080 × 1920</span>
        </div>
        <div className="mt-3 flex justify-between border-b border-hairline pb-1">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="mono text-[0.6rem] text-ash tabular-nums">
              00:{String(i * 5).padStart(2, "0")}
            </span>
          ))}
        </div>
        <div className="relative mt-2 space-y-1.5">
          {(["V2", "V1", "A1"] as const).map((track) => (
            <div key={track} className="flex items-stretch gap-2">
              <span className="mono w-7 shrink-0 self-center text-[0.6rem] text-ash">{track}</span>
              <div className="relative h-11 flex-1 rounded-md bg-white/[0.03] sm:h-14">
                {track === "A1" ? (
                  <svg data-wave viewBox="0 0 700 40" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
                    <path d={wave} stroke="#3ddc97" strokeOpacity="0.8" strokeWidth="2" fill="none" />
                  </svg>
                ) : (
                  craft.clips
                    .filter((c) => c.track === track)
                    .map((c) => (
                      <div
                        key={c.label}
                        data-clip
                        className={`absolute inset-y-1 flex items-center overflow-hidden rounded-[5px] px-2 text-xs font-medium sm:text-sm ${
                          track === "V2" ? "bg-[#7b3cff]/80 text-bone" : "bg-[#2a5bff]/85 text-bone"
                        }`}
                        style={{ left: `${layout[c.label].left}%`, width: `${layout[c.label].width}%` }}
                      >
                        <span className="truncate">{c.label}</span>
                      </div>
                    ))
                )}
              </div>
            </div>
          ))}
          <span className="mono absolute bottom-1 right-2 text-[0.6rem] text-ash">Sound design</span>
          {/* playhead */}
          <div className="pointer-events-none absolute -top-3 bottom-0 left-9 right-0" aria-hidden>
            <div data-playhead className="absolute inset-y-0 left-0 w-px bg-signal">
              <span className="absolute -left-[5px] -top-1 size-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-signal" />
            </div>
          </div>
        </div>
      </div>

      {/* stats */}
      <dl data-stats className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline lg:grid-cols-4">
        {craft.stats.map((s) => (
          <div key={s.label} className="bg-black/80 p-6 backdrop-blur sm:p-8">
            <dt className="mono text-ash">{s.label}</dt>
            <dd className="display mt-3 text-6xl text-bone sm:text-7xl">
              {s.value === null ? (
                s.display
              ) : (
                <>
                  <span data-count={s.value} data-decimals={s.decimals}>
                    {s.value.toFixed(s.decimals)}
                  </span>
                  {s.suffix}
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
