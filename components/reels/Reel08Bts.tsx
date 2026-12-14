import Image from "next/image";
import { bts } from "@/data/portfolio";
import { ReelHeader } from "@/components/ui/ReelHeader";

type Tile = { kind: "photo"; src: string; alt: string; width: number; height: number } | { kind: "todo"; name: string };

/** REEL 08 · BEHIND THE SCENES. Two duotone rows drifting in opposite directions; full colour on hover. */
export function Reel08Bts() {
  const tiles: Tile[] = [
    ...bts.photos.map((p) => ({ kind: "photo" as const, ...p })),
    ...bts.placeholders.map((name) => ({ kind: "todo" as const, name })),
  ];
  // repeat so one row is always wider than the widest screen
  const rowA = [...tiles, ...tiles];
  const rowB = [...rowA].reverse();

  const renderRow = (row: Tile[], hidden: boolean) =>
    row.map((t, i) =>
      t.kind === "photo" ? (
        <figure key={`${t.src}-${i}`} className="duotone relative mr-4 h-[34svh] shrink-0 overflow-hidden rounded-xl" style={{ aspectRatio: `${t.width}/${t.height}` }} aria-hidden={hidden || undefined}>
          <Image src={t.src} alt={hidden ? "" : t.alt} fill sizes="30vw" quality={70} className="object-cover" />
        </figure>
      ) : (
        <div
          key={`${t.name}-${i}`}
          aria-hidden
          className="mr-4 flex h-[34svh] shrink-0 items-end rounded-xl border border-dashed border-hairline bg-panel p-4"
          style={{ aspectRatio: "3/4" }}
        >
          <span className="mono text-[0.62rem] text-ash">{t.name} · add photo</span>
        </div>
      ),
    );

  return (
    <section id="bts" tabIndex={-1} aria-labelledby="bts-title" className="relative overflow-hidden py-32 outline-none">
      <div className="px-frame">
        <ReelHeader id="bts" />
        <h2 id="bts-title" className="display mt-12 text-[clamp(3rem,7vw,7rem)] text-bone">
          Behind the <em>scenes.</em>
        </h2>
      </div>
      <div className="mt-14 space-y-4">
        {[rowA, rowB].map((row, r) => (
          <div key={r} className="overflow-hidden">
            <div className="marquee" data-reverse={r === 1 || undefined} style={{ ["--marquee-speed" as string]: "70s" }}>
              <div className="flex">{renderRow(row, r === 1)}</div>
              <div className="flex" aria-hidden>
                {renderRow(row, true)}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mono px-frame mt-6 text-ash">{bts.caption}</p>
    </section>
  );
}
