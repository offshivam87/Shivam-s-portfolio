import Image from "next/image";
import {
  credits,
  education,
  experience,
  journey,
  origin,
  person,
  photos,
  playground,
  projects,
  socials,
  stack,
  testimonials,
  vzualvibe,
  workflow,
  bts,
} from "@/data/portfolio";
import { isTodo, shown } from "@/lib/show";
import { ToolCube } from "./ToolCube";
import { no } from "./sections";

/* ------------------------------------------------------------ PROJECTS (terminal + GitHub) */

const heat = "0130120201302101320120123013".split("").map(Number);
const heatColor = ["#E7E7E4", "#FFD2BF", "#FFA27D", "#FF5A1F"];

export function Projects() {
  return (
    <section className="v-sec v-dots" style={{ paddingTop: 10 }}>
      <div className="v-two" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
        <div data-reveal className="v-mono" style={{ borderRadius: 20, background: "var(--v-ink)", color: "#E6E6E6", padding: "22px 24px", fontSize: 13, lineHeight: 1.8 }}>
          <p style={{ margin: "0 0 12px", color: "#8A8D96" }}>
            ~/offshivam87 <span style={{ color: "var(--v-orange)" }}>$</span> ls ./projects
          </p>
          {projects.map((p, i) => {
            const desc = shown(p.description);
            return (
              <p key={p.name} style={{ margin: i ? "10px 0 0" : 0 }}>
                <span style={{ color: "var(--v-orange)" }}>▸</span>{" "}
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontWeight: 500, textDecoration: "none" }}>
                    {p.name}
                  </a>
                ) : (
                  <b style={{ color: "#fff", fontWeight: 500 }}>{p.name}</b>
                )}{" "}
                <span className="v-c">— {p.stack.filter((s) => !isTodo(s)).join(", ")}</span>
                {p.live ? (
                  <>
                    {" "}
                    <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ color: "var(--v-violet)" }}>
                      live ↗
                    </a>
                  </>
                ) : null}
                {desc ? (
                  <>
                    <br />
                    <span style={{ color: "#8A8D96" }}>&nbsp;&nbsp;{desc}</span>
                  </>
                ) : null}
              </p>
            );
          })}
          <p style={{ margin: "16px 0 0", color: "#8A8D96" }}>
            ~/offshivam87 <span style={{ color: "var(--v-orange)" }}>$</span> ls ./playground
          </p>
          <p style={{ margin: 0, color: "#C8C9CE", wordSpacing: "0.6em" }}>{playground.map((p) => p.replace(/ /g, "-")).join(" ")}</p>
        </div>

        <div data-reveal className="v-card" style={{ borderRadius: 20, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
            <p style={{ margin: 0, fontSize: 19, fontWeight: 600, letterSpacing: "-0.03em" }}>github.com/offshivam87</p>
            <span className="v-mono" style={{ fontSize: 11, color: "var(--v-mute)" }}>
              21 PUBLIC REPOS
            </span>
          </div>
          <div aria-hidden style={{ display: "grid", gridTemplateColumns: "repeat(28, 1fr)", gap: 4, margin: "20px 0" }}>
            {heat.map((h, i) => (
              <span key={i} style={{ aspectRatio: "1", borderRadius: 3, background: heatColor[h] }} />
            ))}
          </div>
          <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: 1.6, color: "var(--v-mute)" }}>
            Client sites, MERN apps, AI experiments and small builds from the Sheryians cohort.
          </p>
          <a className="v-btn" href="https://github.com/offshivam87" target="_blank" rel="noopener noreferrer">
            Open GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ STACK */

export function Stack() {
  const violet = new Set(["AI", "Video & motion"]);
  return (
    <section id="stack" className="v-sec v-dark" style={{ position: "relative", overflow: "hidden" }}>
      <ToolCube />
      <p className="v-eyebrow" style={{ color: "#8A8D96" }}>
        {no("stack")} The stack
      </p>
      <h2 className="v-h2" style={{ marginBottom: 48 }} data-reveal>
        npm install <span style={{ color: "var(--v-orange)" }}>shivam</span>
      </h2>
      <div className="v-two" style={{ gridTemplateColumns: "1fr 1.4fr" }}>
        <pre
          data-reveal
          className="v-mono"
          style={{ margin: 0, padding: 24, borderRadius: 20, background: "#141416", border: "1px solid rgba(255,255,255,.07)", fontSize: 13, lineHeight: 1.8, color: "#E6E6E6", whiteSpace: "pre", overflow: "auto" }}
        >
          <span className="v-c">{"// package.json"}</span>
          {"\n{\n  "}
          <span className="v-f">&quot;name&quot;</span>: <span className="v-s">&quot;shivam-mishra&quot;</span>
          {",\n  "}
          <span className="v-f">&quot;dependencies&quot;</span>
          {": {\n"}
          {["next", "react", "express", "mongoose", "gsap", "langchain"].map((d, i, a) => (
            <span key={d}>
              {"    "}
              <span className="v-f">&quot;{d}&quot;</span>: <span className="v-s">&quot;{i < 2 ? "latest" : "*"}&quot;</span>
              {i < a.length - 1 ? ",\n" : "\n"}
            </span>
          ))}
          {"  },\n  "}
          <span className="v-f">&quot;devDependencies&quot;</span>
          {": {\n    "}
          <span className="v-f">&quot;premiere-pro&quot;</span>: <span className="v-s">&quot;2.5+ yrs&quot;</span>
          {",\n    "}
          <span className="v-f">&quot;after-effects&quot;</span>: <span className="v-s">&quot;*&quot;</span>
          {"\n  }\n}"}
        </pre>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
          {Object.entries(stack).map(([group, items]) => (
            <div key={group} className="v-stack-card" data-reveal>
              <p className="v-mono" style={{ margin: "0 0 10px", fontSize: 11, letterSpacing: ".1em", color: violet.has(group) ? "var(--v-violet)" : "var(--v-orange)" }}>
                {group.toUpperCase()}
              </p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#C8C9CE" }}>{items.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ ORIGIN */

export function Origin() {
  const colors = [undefined, "var(--v-violet)", "var(--v-orange)"];
  return (
    <section id="about" style={{ position: "relative", minHeight: "min(900px, 100svh)", background: "#05070B", color: "#EFEFED", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "62%", opacity: 0.9 }}>
        <Image src={photos.credits.src} alt={photos.credits.alt} fill sizes="62vw" quality={70} style={{ objectFit: "cover", objectPosition: photos.credits.position }} />
      </div>
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #05070B 34%, rgba(5,7,11,.4) 62%, rgba(5,7,11,0)), linear-gradient(to top, #05070B, rgba(5,7,11,0) 40%)" }} />
      <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 340, background: "radial-gradient(60% 80% at 60% 100%, rgba(31,123,255,.55), rgba(31,123,255,0))" }} />

      <div className="v-sec" style={{ position: "relative", maxWidth: 660, paddingTop: "clamp(90px, 9vw, 130px)" }}>
        <p className="v-eyebrow" style={{ color: "#8A8D96" }}>
          {no("origin")} Origin
        </p>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {origin.lines.map((line, i) => (
            <li key={line} data-reveal style={{ display: "grid", gridTemplateColumns: "84px 1fr", alignItems: "baseline", padding: "6px 0" }}>
              <span className="v-mono" style={{ fontSize: 12, padding: "6px 10px", borderRadius: 999, background: "rgba(255,255,255,.1)", justifySelf: "start" }}>
                Step 0{i + 1}
              </span>
              <span style={{ fontSize: "clamp(40px, 4.4vw, 64px)", fontWeight: 600, letterSpacing: "-0.05em", lineHeight: 1.05, color: colors[i] }}>{line}</span>
            </li>
          ))}
        </ol>
        <p data-reveal style={{ margin: "30px 0 0", fontSize: 18, lineHeight: 1.65, color: "#C8C9CE" }}>
          {origin.body}
        </p>
        <p style={{ margin: "26px 0 0", display: "inline-flex", padding: "12px 18px", borderRadius: 16, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.16)", fontSize: 14 }}>
          {person.status}
        </p>
      </div>
      <div style={{ position: "absolute", right: "var(--v-pad)", bottom: 40, padding: "16px 22px", borderRadius: 22, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", backdropFilter: "blur(10px)" }}>
        <p style={{ margin: 0, fontSize: 40, fontWeight: 600, letterSpacing: "-0.04em" }}>{vzualvibe.name}</p>
        <p className="v-mono" style={{ margin: 0, textAlign: "right", fontSize: 11, color: "#C8C9CE" }}>
          {vzualvibe.mission}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ PROCESS */

export function Process() {
  return (
    <section className="v-sec v-dots" style={{ textAlign: "center" }}>
      <p className="v-eyebrow">{no("process")} How a project runs</p>
      <h2 className="v-h2" data-reveal>
        From{" "}
        <span className="v-pill" style={{ background: "var(--v-violet)", color: "#fff" }}>
          brief
        </span>{" "}
        to <span style={{ color: "var(--v-orange)" }}>deploy.</span>
      </h2>
      <div style={{ position: "relative", maxWidth: 900, margin: "56px auto 0" }} data-dial>
        <svg viewBox="0 0 900 300" width="100%" aria-hidden>
          <path d="M60 290 A 456 456 0 0 1 840 290" fill="none" stroke="#C9C9C6" strokeWidth="1.5" />
          <path data-dial-arc d="M60 290 A 456 456 0 0 1 840 290" fill="none" stroke="#FF5A1F" strokeWidth="3" />
          <g stroke="#9C9C99" strokeWidth="1.5">
            {[
              [60, 290, 72, 290],
              [128, 196, 138, 203],
              [223, 125, 229, 136],
              [335, 84, 338, 96],
              [450, 70, 450, 82],
              [565, 84, 562, 96],
              [677, 125, 671, 136],
              [772, 196, 762, 203],
              [840, 290, 828, 290],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
            ))}
          </g>
        </svg>
        {[
          ["11%", "52%", -30],
          ["33%", "14%", -12],
          ["63%", "14%", 12],
          ["85%", "52%", 30],
        ].map(([l, t, r], i) => (
          <span key={i} className="v-mono" style={{ position: "absolute", left: l, top: t, padding: "6px 10px", borderRadius: 8, background: "var(--v-orange)", color: "var(--v-ink)", fontSize: 12, transform: `rotate(${r}deg)` }}>
            0{i + 1}
          </span>
        ))}
        <p style={{ position: "absolute", left: 0, right: 0, top: "52%", margin: 0, fontSize: "clamp(56px, 6.7vw, 96px)", fontWeight: 700, letterSpacing: "-0.06em" }}>
          <span data-dial-num>100</span>%
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 40, textAlign: "left" }}>
        {workflow.map((w, i) => (
          <div key={w.step} className="v-card" style={{ padding: 22, borderRadius: 20 }} data-reveal>
            <p className="v-mono" style={{ margin: 0, fontSize: 11, color: "var(--v-orange)" }}>
              (0{i + 1}/0{workflow.length})
            </p>
            <p style={{ margin: "8px 0 6px", fontSize: 24, fontWeight: 600, letterSpacing: "-0.04em" }}>{w.step}</p>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--v-mute)" }}>{w.line}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ CAREER (git log) */

const hashes = ["a3f9c21", "7c1e0b4", "51d2e88", "0e94a6f", "9b07c3d", "4e2a1f0", "c81d5e2"];

export function Career() {
  const founder = experience.find((e) => e.org === "VzualVibe")!;
  const free = experience.filter((e) => e.org === "Self-employed");
  const jobs = experience.filter((e) => e.org !== "VzualVibe" && e.org !== "Self-employed");
  const entries = [
    { title: `${founder.role} · ${founder.org}`, lines: [`${founder.place} · present — ${founder.body.split(".")[0].toLowerCase()}`] },
    {
      title: "Freelance video editor & web developer",
      lines: [free.map((f) => f.place).join(" · "), "Instagram, Upwork · 5 live client sites", "incl. Myth Busters / Solar Gyaan series for RB Earthing"],
    },
    ...jobs.map((j) => ({ title: `${j.role} · ${j.org}`, lines: [`${j.place} · ${j.from} – ${j.to}`] })),
    ...education
      .filter((e) => !e.title.startsWith("Senior"))
      .map((e) => ({ title: `${e.title.startsWith("Job") ? "cert: " : ""}${e.title.replace(": Certificate of Completion", "")} · ${e.org}`, lines: [e.detail.split(" · ").slice(0, 2).join(" · ")] })),
  ];

  return (
    <section className="v-sec v-rule">
      <p className="v-eyebrow">{no("career")} Still rendering</p>
      <h2 className="v-h2" style={{ marginBottom: 44 }} data-reveal>
        git log <span style={{ color: "#A9AAB0" }}>--career</span>
      </h2>
      <div className="v-two" style={{ gridTemplateColumns: "1.4fr 1fr" }}>
        <div data-reveal className="v-mono" style={{ borderRadius: 20, background: "var(--v-ink)", color: "#E6E6E6", padding: 24, fontSize: 13, lineHeight: 1.75, overflowX: "auto" }}>
          {entries.map((e, i) => (
            <p key={e.title} style={{ margin: i ? "12px 0 0" : 0 }}>
              <span style={{ color: "#FFB86B" }}>* {hashes[i]}</span> {i === 0 ? <span style={{ color: "var(--v-green)" }}>(HEAD -&gt; main) </span> : null}
              <b style={{ color: "#fff", fontWeight: 500 }}>{e.title}</b>
              {e.lines.map((l) => (
                <span key={l} style={{ display: "block", color: "#8A8D96" }}>
                  | &nbsp;{l}
                </span>
              ))}
            </p>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="v-card" style={{ borderRadius: 20, padding: "22px 24px" }} data-reveal>
            <p className="v-eyebrow" style={{ margin: "0 0 12px" }}>
              status.json · currently
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, fontSize: 16, lineHeight: 2 }}>
              {journey.currently.map((c, i) => (
                <li key={c}>
                  <span style={{ color: i < 2 ? "var(--v-green)" : i < 4 ? "var(--v-violet)" : "var(--v-orange)" }}>●</span> {c}
                </li>
              ))}
            </ul>
          </div>
          {bts.photos[0] ? (
            <figure data-reveal style={{ margin: 0, position: "relative", borderRadius: 20, overflow: "hidden", aspectRatio: "16 / 10" }}>
              <Image src={bts.photos[0].src} alt={bts.photos[0].alt} fill sizes="(max-width: 820px) 100vw, 40vw" quality={70} style={{ objectFit: "cover" }} />
              <figcaption className="v-mono" style={{ position: "absolute", left: 12, bottom: 12, padding: "7px 12px", borderRadius: 999, background: "rgba(255,255,255,.85)", fontSize: 10, letterSpacing: ".1em" }}>
                BTS · {bts.caption}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ TESTIMONIALS */

const tilts = ["-2deg", "1.5deg", "-1deg"];

export function Testimonials() {
  return (
    <section className="v-sec v-rule">
      <div className="v-head">
        <div>
          <p className="v-eyebrow">{no("words")} Kind words</p>
          <h2 className="v-h2" data-reveal>
            What they{" "}
            <span className="v-pill" style={{ background: "var(--v-orange)", color: "var(--v-ink)" }}>
              said.
            </span>
          </h2>
        </div>
        <p className="v-lede" style={{ maxWidth: 380 }}>
          From the agencies and clients I&apos;ve cut and built for.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
        {testimonials
          .filter((t) => process.env.NODE_ENV !== "production" || !isTodo(t.quote))
          .map((t, i) => {
            const real = !isTodo(t.quote);
            const role = shown(t.role);
            return (
              <figure key={t.name} className="v-tcard" style={{ ["--tilt" as string]: tilts[i % 3] }} data-reveal>
                <span className="v-q" aria-hidden>
                  &ldquo;
                </span>
                <blockquote style={{ margin: "18px 0 26px", fontSize: 21, lineHeight: 1.45, fontWeight: 500, letterSpacing: "-0.02em", color: real ? "var(--v-ink)" : "var(--v-soft)" }}>
                  {real ? t.quote : `[${t.ask}]`}
                </blockquote>
                <figcaption style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 18, borderTop: "1px solid var(--v-line)" }}>
                  <span style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: "#F2F2F0", fontWeight: 600 }}>{t.name[0]}</span>
                  <span>
                    <b style={{ display: "block", fontSize: 16, fontWeight: 600 }}>{t.name}</b>
                    <span style={{ fontSize: 13, color: "var(--v-mute)" }}>{role ?? "[Name, role]"}</span>
                  </span>
                </figcaption>
                {real ? null : (
                  <span className="v-ph" style={{ position: "absolute", top: 22, right: 22 }}>
                    Placeholder
                  </span>
                )}
              </figure>
            );
          })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ CONTACT + FOOTER */

export function Contact() {
  return (
    <section id="contact" className="v-sec v-dots v-rule" style={{ textAlign: "center", paddingBottom: 80 }}>
      <p className="v-eyebrow" style={{ marginBottom: 18 }}>
        End credits
      </p>
      <h2 className="v-h2" style={{ fontSize: "clamp(52px, 7.2vw, 104px)" }} data-reveal>
        {credits.cta[0]}
        <br />
        <span className="v-pill" style={{ background: "var(--v-ink)", color: "#EFEFED", transform: "rotate(-1.5deg)" }}>
          {credits.cta[1]}
        </span>
      </h2>
      <p style={{ margin: "28px auto 0", maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: "var(--v-mute)" }}>{credits.note}</p>
      <a
        href={`mailto:${person.email}`}
        className="v-mono"
        style={{ maxWidth: 620, margin: "34px auto 0", display: "flex", alignItems: "center", gap: 10, padding: "8px 8px 8px 22px", borderRadius: 999, background: "var(--v-ink)", fontSize: 14, textAlign: "left", textDecoration: "none" }}
      >
        <span style={{ color: "var(--v-orange)" }}>$</span>
        <span style={{ flex: 1, color: "#EFEFED", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>say-hi --to {person.email}</span>
        <span aria-hidden style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "50%", background: "#EFEFED", color: "var(--v-ink)", fontSize: 18, flex: "none" }}>
          ↵
        </span>
      </a>
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 18 }}>
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer me" className="v-card" style={{ textDecoration: "none", fontSize: 14, padding: "11px 16px", borderRadius: 999 }}>
            {s.label} ↗
          </a>
        ))}
      </div>
      <div className="v-mono" style={{ display: "inline-grid", gridTemplateColumns: "auto auto", gap: "6px 24px", marginTop: 64, fontSize: 12, letterSpacing: ".06em", textAlign: "left" }}>
        {credits.roll
          .filter(([k]) => k !== "Motion by")
          .map(([k, v]) => (
            <span key={k} style={{ display: "contents" }}>
              <span style={{ color: "var(--v-mute)", textAlign: "right" }}>{k.toUpperCase()}</span>
              <span>{v.toUpperCase()}</span>
            </span>
          ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ position: "relative", overflow: "hidden", padding: "0 var(--v-pad) 22px" }}>
      <p className="v-footer-word" aria-hidden>
        {person.firstName.toUpperCase()}
      </p>
      <div className="v-mono" style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", marginTop: 18, fontSize: 11, letterSpacing: ".1em", color: "var(--v-mute)" }}>
        <span>{credits.footer.toUpperCase()}</span>
        <span>
          © {credits.year} {person.name.toUpperCase()}
        </span>
        <a href="#top" style={{ textDecoration: "none" }}>
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

export function Nav() {
  return (
    <nav className="v-nav" aria-label="Main">
      <a href="#top" className="v-logo">
        shivam<span style={{ color: "var(--v-orange)" }}>.</span>
      </a>
      <ul>
        <li>
          <a href="#work">Edits</a>
        </li>
        <li>
          <a href="#sites">Websites</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#contact">Say hi</a>
        </li>
      </ul>
    </nav>
  );
}
