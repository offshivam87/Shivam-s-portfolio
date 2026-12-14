import { ReelMotion } from "./ReelMotion";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { workflow } from "@/data/portfolio";

/**
 * REEL 07 · PROCESS. A scrubbed timeline: Brief → Rough cut → Polish → Deliver.
 * Desktop pins the reel and the playhead crosses it; phones get a vertical version.
 */
export function Reel07Process() {

  return (
    <section id="process" tabIndex={-1} aria-labelledby="process-title" className="relative outline-none">
      <ReelMotion name="process" />
      <div data-pin className="px-frame flex flex-col justify-center py-32 lg:h-[100svh] lg:py-0">
        <ReelHeader id="process" />
        <h2 id="process-title" className="display mt-12 text-[clamp(3rem,7vw,7rem)] text-bone">
          How a project <em>plays out.</em>
        </h2>

        <div data-steps className="relative mt-16 lg:mt-24">
          {/* track */}
          <div aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-hairline lg:left-0 lg:top-[7px] lg:h-px lg:w-full" />
          <div
            aria-hidden
            data-progress
            className="absolute left-[7px] top-0 h-full w-px origin-top bg-signal lg:left-0 lg:top-[7px] lg:h-px lg:w-full lg:origin-left"
          />
          <ol className="relative grid gap-12 lg:grid-cols-4 lg:gap-8">
            {workflow.map((s, i) => (
              <li key={s.step} data-marker className="flex gap-6 lg:flex-col lg:gap-8">
                <span data-dot aria-hidden className="relative mt-0.5 size-[15px] shrink-0 rounded-full border-4 border-black bg-[#2a2724]">
                  <span data-dot-on className="absolute inset-0 rounded-full bg-signal" />
                </span>
                <div data-copy>
                  <p className="mono text-ash">Step {String(i + 1).padStart(2, "0")}</p>
                  <h3 data-step-title className="display mt-2 text-4xl text-bone sm:text-5xl">{s.step}</h3>
                  <p className="mt-3 max-w-xs text-bone/75">{s.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
