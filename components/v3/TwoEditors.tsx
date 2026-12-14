import Image from "next/image";
import { craft, work } from "@/data/portfolio";
import { shown } from "@/lib/show";
import { no } from "./sections";

const feature = work.find((w) => w.slug === "educational-purposes") ?? work[0];

const tracks = [
  { id: "V2", clips: [["Captions", 2], ["Motion graphics", 3], ["", 2]], bg: "#3C2E5C", ink: "#D9C7FB" },
  { id: "V1", clips: [["Cutting", 3], ["Hooks", 2], ["Color", 2]], bg: "#A574F4", ink: "#141416" },
  { id: "A1", clips: [["Sound design · SFX · Music", 5], ["VO", 2]], bg: "#1F4D36", ink: "#BFE6CF" },
] as const;

/** (01) WHAT I DO. A video timeline and a code editor, side by side. */
export function TwoEditors() {
  const metric = shown(feature.metric);
  return (
    <section id="what" className="v-sec" style={{ paddingTop: "clamp(90px, 9vw, 130px)" }}>
      <div className="v-head" data-reveal>
        <div>
          <p className="v-eyebrow">{no("what")} What I do</p>
          <h2 className="v-h2">
            Same brain.
            <br />
            <span className="v-pill" style={{ background: "var(--v-ink)", color: "#EFEFED" }}>
              Two editors.
            </span>
          </h2>
        </div>
        <p className="v-lede">
          Video editor and motion designer first, MERN + Next.js developer on top. I edit the videos, then I build the
          websites they live on.
        </p>
      </div>

      <div className="v-two">
        {/* video editor */}
        <div className="v-win" data-reveal>
          <div className="v-win-bar">
            <span>● SEQUENCE 01 — {feature.title.toUpperCase()}</span>
            <span style={{ color: "var(--v-orange)" }}>00:00:14:07</span>
          </div>
          <div style={{ padding: 16, display: "grid", gridTemplateColumns: "1fr 150px", gap: 14 }}>
            <div style={{ position: "relative", aspectRatio: "16 / 10", borderRadius: 12, overflow: "hidden" }}>
              <Image src={feature.poster} alt={`Frame from the reel ${feature.title}`} fill sizes="(max-width: 820px) 70vw, 30vw" quality={70} style={{ objectFit: "cover" }} />
            </div>
            <div className="v-mono" style={{ fontSize: 11, lineHeight: 2, color: "#8A8D96" }}>
              EFFECTS
              {["Punch-in zoom", "Word captions", "Color grade", "SFX whoosh"].map((e) => (
                <span key={e} style={{ display: "block", color: "#E6E6E6" }}>
                  ▸ {e}
                </span>
              ))}
              {metric ? (
                <>
                  RESULT
                  <span style={{ display: "block", color: "var(--v-violet)" }}>{metric}</span>
                </>
              ) : null}
            </div>
          </div>
          <div className="v-mono" style={{ position: "relative", padding: "4px 16px 18px", display: "flex", flexDirection: "column", gap: 6, fontSize: 10 }}>
            {tracks.map((t) => (
              <div key={t.id} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ width: 24, color: "#8A8D96" }}>{t.id}</span>
                {t.clips.map(([label, flex], i) =>
                  label ? (
                    <span key={i} className="v-clip" style={{ flex, background: t.bg, color: t.ink }}>
                      {label}
                    </span>
                  ) : (
                    <span key={i} style={{ flex }} />
                  ),
                )}
              </div>
            ))}
            <span className="v-playhead" data-playhead aria-hidden />
          </div>
          <div style={{ padding: "0 16px 18px", display: "flex", flexWrap: "wrap", gap: 6 }}>
            {craft.tools.edit.map((t) => (
              <span key={t} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 999, background: "rgba(255,255,255,.06)" }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* code editor */}
        <div className="v-win" data-reveal style={{ display: "grid", gridTemplateColumns: "170px 1fr", gridTemplateRows: "auto 1fr auto" }}>
          <div className="v-win-bar" style={{ gridColumn: "1 / -1", justifyContent: "flex-start", gap: 6 }}>
            <span className="v-dot" style={{ background: "#FF5F57" }} />
            <span className="v-dot" style={{ background: "#FEBC2E" }} />
            <span className="v-dot" style={{ background: "#28C840" }} />
            <span style={{ marginLeft: 10 }}>~/shivam-portfolio — data/portfolio.ts</span>
          </div>
          <div className="v-mono" style={{ padding: 14, borderRight: "1px solid rgba(255,255,255,.07)", fontSize: 11, lineHeight: 2, color: "#8A8D96" }}>
            ▾ app
            <br />
            &nbsp;&nbsp;page.tsx
            <br />
            &nbsp;&nbsp;layout.tsx
            <br />▾ components
            <br />
            &nbsp;&nbsp;v3/
            <br />▾ data
            <span style={{ display: "block", margin: "0 -14px", padding: "0 14px 0 26px", background: "rgba(255,90,31,.14)", color: "#FF8A5C" }}>
              portfolio.ts
            </span>
            ▸ lib
            <br />▸ public
          </div>
          <pre className="v-mono" style={{ margin: 0, padding: "14px 18px", fontSize: 12, lineHeight: 1.75, color: "#E6E6E6", whiteSpace: "pre", overflow: "hidden" }}>
            <span className="v-c">{"// one file feeds the site, SEO and /llms.txt"}</span>
            {"\n"}
            <span className="v-k">export const</span>
            {" person = {\n  name: "}
            <span className="v-s">&quot;Shivam Mishra&quot;</span>
            {",\n  roles: ["}
            <span className="v-s">&quot;Video Editor&quot;</span>, <span className="v-s">&quot;Motion Designer&quot;</span>
            {",\n          "}
            <span className="v-s">&quot;Full-Stack Developer&quot;</span>
            {"],\n  location: "}
            <span className="v-s">&quot;Gorakhpur, India&quot;</span>
            {",\n};\n\n"}
            <span className="v-k">export const</span>
            {" stack = {\n  frontend: ["}
            <span className="v-s">&quot;Next.js&quot;</span>, <span className="v-s">&quot;React&quot;</span>, <span className="v-s">&quot;GSAP&quot;</span>
            {"],\n  backend:  ["}
            <span className="v-s">&quot;Node.js&quot;</span>, <span className="v-s">&quot;Express&quot;</span>, <span className="v-s">&quot;MongoDB&quot;</span>
            {"],\n  ai:       ["}
            <span className="v-s">&quot;Gemini&quot;</span>, <span className="v-s">&quot;LangChain&quot;</span>, <span className="v-s">&quot;RAG&quot;</span>
            {"],\n};"}
            <span data-caret style={{ display: "inline-block", width: 7, height: 14, marginLeft: 2, verticalAlign: -2, background: "var(--v-orange)" }} />
          </pre>
          <div className="v-mono" style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", padding: "8px 16px", background: "var(--v-orange)", color: "var(--v-ink)", fontSize: 11 }}>
            <span>⎇ main · ✓ build passed</span>
            <span>TypeScript · UTF-8</span>
          </div>
        </div>
      </div>
    </section>
  );
}
