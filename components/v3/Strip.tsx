import Image from "next/image";
import { Fragment } from "react";
import { clients } from "@/data/portfolio";

/** Clients and teams, moving left. Pauses on hover; each chip turns colour on hover. */
export function LogoStrip() {
  const missingLogos = clients.some((c) => !c.logo);
  const row = clients.map((c) => (
    <div className="v-logo-chip" key={c.name}>
      {c.logo ? (
        <Image src={c.logo} alt="" width={42} height={42} />
      ) : (
        <i style={{ background: c.tint, color: c.ink }}>{c.mono}</i>
      )}
      <span>
        <b>{c.name}</b>
        <small>{c.work}</small>
      </span>
    </div>
  ));

  return (
    <section aria-label="Brands and teams I've worked with" style={{ padding: "56px 0 24px" }}>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, padding: "0 var(--v-pad) 22px" }}
      >
        <p className="v-eyebrow" style={{ margin: 0 }}>
          <span style={{ color: "var(--v-orange)" }}>✦</span> Brands &amp; teams I&apos;ve worked with
        </p>
        {missingLogos && process.env.NODE_ENV !== "production" ? <span className="v-ph">Logos: add files in /public/logos</span> : null}
      </div>
      <ul className="sr-only">
        {clients.map((c) => (
          <li key={c.name}>
            {c.name}: {c.work}
          </li>
        ))}
      </ul>
      <div className="v-logos" aria-hidden>
        <div className="v-track" data-dir="left" style={{ ["--v-speed" as string]: "36s" }}>
          <Fragment>{row}</Fragment>
          <Fragment>{row.map((r, i) => <Fragment key={i}>{r}</Fragment>)}</Fragment>
        </div>
      </div>
    </section>
  );
}
