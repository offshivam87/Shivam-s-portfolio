"use client";

import { useMemo, useRef, useState } from "react";
import { craft, work, type WorkCategory } from "@/data/portfolio";
import { shown } from "@/lib/show";

const ratio = { "9/16": "9:16", "1/1": "1:1", "16/9": "16:9" } as const;

/** (02) THE EDIT REEL. A player plus a playlist; tabs filter edits and motion. */
export function EditReel({ label }: { label: string }) {
  const [filter, setFilter] = useState<"all" | WorkCategory>("all");
  const [slug, setSlug] = useState(work.find((w) => w.slug === "treasure-chest")?.slug ?? work[0].slug);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  const items = useMemo(() => (filter === "all" ? work : work.filter((w) => w.category === filter)), [filter]);
  const current = work.find((w) => w.slug === slug) ?? work[0];
  const count = (c: WorkCategory) => work.filter((w) => w.category === c).length;

  const pick = (next: string) => {
    if (next === slug) return void video.current?.play();
    setSlug(next);
    setPlaying(true);
  };

  return (
    <section id="work" className="v-sec" style={{ paddingTop: 40 }}>
      <div className="v-head" data-reveal>
        <div>
          <p className="v-eyebrow">{label} The edit reel</p>
          <h2 className="v-h2">
            Selected{" "}
            <span className="v-pill" style={{ background: "var(--v-orange)", color: "#fff" }}>
              edits
            </span>
          </h2>
        </div>
        <div className="v-tabs" role="group" aria-label="Filter the reel">
          {(
            [
              ["all", `All · ${work.length}`],
              ["edits", `Edits · ${count("edits")}`],
              ["motion", `Motion · ${count("motion")}`],
            ] as const
          ).map(([id, text]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {text}
            </button>
          ))}
        </div>
      </div>

      <div className="v-two" style={{ gridTemplateColumns: "1.6fr 1fr" }} data-reveal>
        <div className="v-player">
          <video
            key={current.slug}
            ref={video}
            src={current.video}
            poster={current.poster}
            controls={playing}
            playsInline
            preload="none"
            autoPlay={playing}
            onPlay={() => setPlaying(true)}
            onEnded={() => setPlaying(false)}
            aria-label={`${current.title}, ${current.role}`}
          />
          {!playing && (
            <button
              type="button"
              onClick={() => {
                setPlaying(true);
                void video.current?.play();
              }}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: 22,
                border: 0,
                textAlign: "left",
                color: "#EFEFED",
                font: "inherit",
                cursor: "pointer",
                background: "linear-gradient(to top, rgba(11,11,12,.85), rgba(11,11,12,0) 55%)",
              }}
            >
              <span className="v-mono" style={{ fontSize: 11, letterSpacing: ".1em", color: "var(--v-violet)" }}>
                {current.role.toUpperCase()} · {current.platform.toUpperCase()}
              </span>
              <span style={{ margin: "4px 0 16px", fontSize: "clamp(22px, 2.1vw, 30px)", fontWeight: 600, letterSpacing: "-0.04em" }}>
                {current.title}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: "50%", background: "#EFEFED", color: "#0B0B0C", fontSize: 13 }}>
                  ▶
                </span>
                <span className="v-mono" style={{ fontSize: 12 }}>
                  PLAY · {ratio[current.aspect]}
                </span>
                <span style={{ position: "relative", flex: 1, height: 4, borderRadius: 4, background: "rgba(239,239,237,.25)" }} />
              </span>
            </button>
          )}
        </div>

        <div style={{ position: "relative", minHeight: 360 }}>
          <ol className="v-list" style={{ position: "absolute", inset: 0 }} aria-label="Playlist">
            {items.map((w) => {
              const metric = shown(w.metric);
              return (
                <li key={w.slug}>
                  <button type="button" aria-current={w.slug === slug} onClick={() => pick(w.slug)}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- 64px thumbs, already small JPGs */}
                    <img src={w.poster} alt="" loading="lazy" decoding="async" />
                    <span>
                      <b style={{ fontWeight: 600, fontSize: 15 }}>{w.title}</b>
                      <br />
                      <span style={{ fontSize: 12, color: "var(--v-mute)" }}>
                        {w.role} · {ratio[w.aspect]}
                      </span>
                    </span>
                    {metric ? (
                      <span className="v-mono" style={{ fontSize: 11, padding: "4px 8px", borderRadius: 999, background: "var(--v-violet)", color: "#fff" }}>
                        {metric.replace(/ views$/, "")}
                      </span>
                    ) : (
                      <span className="v-mono" style={{ fontSize: 11, color: "var(--v-mute)" }}>
                        {w.platform === "Instagram" ? "IG" : w.platform}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="v-stats">
        {craft.stats.map((s) => (
          <div key={s.label} className="v-card v-stat" data-reveal>
            <p>
              {/* counts up from 0 when it scrolls into view (see V3Motion) */}
              <span data-count={s.value} data-decimals={s.decimals}>
                {s.value.toFixed(s.decimals)}
              </span>
              {"suffix" in s && s.suffix ? <span style={{ color: "var(--v-violet)" }}>{s.suffix}</span> : null}
            </p>
            <p className="v-eyebrow" style={{ margin: "2px 0 0" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
