import Image from "next/image";
import { ReelMotion } from "./ReelMotion";
import { Lens } from "./code/Lens";
import { shown } from "@/lib/show";
import { ReelHeader } from "@/components/ui/ReelHeader";
import { codeChips, playground, projects, sites, stack } from "@/data/portfolio";

/** REEL 05 · THE CODE. Cut back to black. The glass cube refracts the live sites as you browse them. */
export function Reel05Code() {
  return (
    <section id="code" tabIndex={-1} aria-labelledby="code-title" className="px-frame relative py-32 outline-none">
      <ReelMotion name="code" />
      <ReelHeader id="code" />
      <h2 id="code-title" className="display mt-16 text-[clamp(2.8rem,7vw,7.5rem)] text-bone">
        <span data-l1 className="block text-bone/45">
          <span data-strike className="strike" style={{ ["--strike" as string]: 1 }}>
            Just another editor.
          </span>
        </span>
        <span data-l2 className="block">
          An editor who <em>ships websites</em> too.
        </span>
      </h2>

      <ul data-chips className="mt-10 flex flex-wrap gap-2" aria-label="Main stack">
        {codeChips.map((c) => (
          <li key={c} data-chip className="mono rounded-full border border-hairline px-3 py-2 text-bone/85">
            {c}
          </li>
        ))}
      </ul>

      {/* Live sites + the lens */}
      <div className="mt-24 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mono text-ash">Live client websites · {sites.length}</p>
          <ol className="mt-4 border-t border-hairline">
            {sites.map((s, i) => (
              <li
                key={s.name}
                data-site={s.name}
                className="group border-b border-hairline py-6"
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono text-ash tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <h3 className="display text-4xl text-bone transition-colors group-hover:text-signal sm:text-5xl">
                      {s.name}
                    </h3>
                    <p className="mono mt-2 text-ash">{s.kind} · {s.stack.join(" · ")}</p>
                    <p className="mt-2 max-w-md text-bone/75">{s.description}</p>
                    <p className="mono mt-3 flex gap-4">
                      {s.live && (
                        <a className="u-link text-bone" href={s.live} target="_blank" rel="noopener noreferrer">
                          Live ↗
                        </a>
                      )}
                      {s.repo && (
                        <a className="u-link text-bone/70" href={s.repo} target="_blank" rel="noopener noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-24 lg:h-[70svh]">
          <Lens />
        </div>
      </div>

      {/* Full-stack & AI */}
      <div data-projects className="mt-32">
        <h3 className="display text-5xl text-bone sm:text-6xl">
          Full-stack <em>&amp; AI.</em>
        </h3>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.name} data-project className="flex flex-col rounded-2xl border border-hairline bg-panel/70 p-6 sm:p-8">
              {p.screenshot && (
                <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-lg border border-hairline">
                  <Image src={p.screenshot} alt={`Screenshot of ${p.name}`} fill sizes="(min-width:768px) 45vw, 100vw" quality={70} className="object-cover object-top" />
                </div>
              )}
              <h4 className="loud text-base tracking-[0.12em] text-bone">{p.name}</h4>
              {shown(p.description) && <p className="mt-3 text-bone/80">{p.description}</p>}
              {p.bullets.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-sm text-bone/70">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-signal" aria-hidden>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mono mt-5 text-ash">{p.stack.join(" · ")}</p>
              <p className="mono mt-auto flex gap-4 pt-6">
                {p.live && (
                  <a className="u-link text-bone" href={p.live} target="_blank" rel="noopener noreferrer">
                    Live ↗
                  </a>
                )}
                {p.repo && (
                  <a className="u-link text-bone/70" href={p.repo} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Stack */}
      <div data-stack className="mt-32 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(stack).map(([group, list]) => (
          <div key={group} data-stack-group className="bg-black p-6">
            <h3 className="mono text-ash">{group}</h3>
            <p className="mt-3 text-bone/85">{list.join(", ")}</p>
          </div>
        ))}
      </div>

      {/* Practice builds */}
      <div className="mt-16 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <h3 className="mono text-ash">Playground builds</h3>
        <p className="text-bone/70">{playground.map((p) => p.name).join(" · ")}</p>
        <a className="mono u-link text-bone" href="https://github.com/offshivam87" target="_blank" rel="noopener noreferrer">
          All on GitHub ↗
        </a>
      </div>
    </section>
  );
}
