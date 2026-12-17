import Image from "next/image";
import { clients } from "@/data/portfolio";

/**
 * Clients, teams and people, moving left as one quiet row of logos: grey at rest, in colour on
 * hover, and the row pauses while the pointer is over it.
 */
export function LogoStrip() {
  const row = (copy: number) =>
    clients.map((c) => (
      <div className="v-brand" key={`${copy}-${c.name}`} data-show={c.show} title={c.name}>
        {c.logo && c.show !== "name" ? (
          <span className="v-brand-logo">
            <Image src={c.logo} alt="" fill sizes="160px" style={{ objectFit: "contain" }} />
          </span>
        ) : null}
        {c.show !== "logo" ? <span className="v-brand-name">{c.name}</span> : null}
      </div>
    ));

  return (
    <section aria-label="Brands and teams I've worked with" style={{ padding: "56px 0 24px" }}>
      <p className="v-eyebrow" style={{ margin: 0, padding: "0 var(--v-pad) 22px" }}>
        <span style={{ color: "var(--v-orange)" }}>✦</span> Brands &amp; teams I&apos;ve worked with
      </p>
      <ul className="sr-only">
        {clients.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
      <div className="v-logos" aria-hidden>
        <div className="v-track" data-dir="left" style={{ ["--v-speed" as string]: "40s" }}>
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}
