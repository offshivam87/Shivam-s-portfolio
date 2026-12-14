import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { origin } from "@/data/portfolio";

/** REEL 02 · ORIGIN. Stacked lines on the left, the story on the right, the portrait pinned between. */
export function Reel02Origin() {

  return (
    <section
     
      id="origin"
      tabIndex={-1}
      aria-labelledby="origin-title"
      className="px-frame relative z-10 min-h-[160svh] pt-32 outline-none"
    >
      <ReelMotion name="origin" />
      <ReelHeader id="origin" />
      <h2 id="origin-title" className="sr-only">
        Origin: where I come from
      </h2>
      <div className="mt-[18svh] grid gap-16 lg:grid-cols-[1fr_minmax(0,460px)_1fr]">
        <div className="display text-[clamp(3.2rem,7vw,7rem)] text-bone">
          {origin.lines.map((l, i) => (
            <p key={l} data-line className={i % 2 === 1 ? "italic text-bone/75" : ""}>
              {l}
            </p>
          ))}
        </div>
        <div aria-hidden className="hidden lg:block" />
        <div data-body className="self-end lg:pb-[10svh]">
          <p className="mono text-ash">Gorakhpur, Uttar Pradesh</p>
          <p className="mt-4 max-w-md text-lg text-bone/85">{origin.body}</p>
        </div>
      </div>
    </section>
  );
}
