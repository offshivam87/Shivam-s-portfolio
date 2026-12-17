"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { origin, person, photos, socials } from "@/data/portfolio";
import { GrowthCard } from "./GrowthCard";
import { WorldGlobe } from "./WorldGlobe";

const pad3 = (n: number) => `(${String(n).padStart(3, "0")})`;
const instagram = socials.find((s) => s.label === "Instagram");

/**
 * (05) TRACK RECORD (section id "origin"). A light layout: on the left a sticky photo frame, on the
 * right the achievements as large blocks. The block in the middle of the screen is the active one;
 * the frame swaps to its image. On phones the frame is hidden and each block shows its image inline.
 */
export function Origin({ label }: { label: string }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const chapters = origin.chapters;

  useEffect(() => {
    const items = Array.from(list.current?.querySelectorAll<HTMLElement>("[data-ch]") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.ch));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section id="about" className="v-sec v-ch" aria-labelledby="origin-title">
        <div className="v-ch-head">
          <div>
            <p className="v-eyebrow">{label} What I&apos;ve done so far</p>
            <h2 id="origin-title" className="v-h2" data-reveal>
              Track record.<sup className="v-ch-sup">({chapters.length})</sup>
            </h2>
          </div>
          <p className="v-mono v-ch-loc">Real numbers from real projects</p>
        </div>

        <div className="v-ch-grid">
          <div className="v-ch-media" aria-hidden>
            <div className="v-ch-frame">
              {chapters.map((c, i) => (
                <div key={c.title} className="v-ch-slide" data-active={i === active}>
                  <span className="v-ch-big" data-globe={"visual" in c}>
                    {"visual" in c ? (
                      c.visual === "growth" ? (
                        <GrowthCard active={i === active} />
                      ) : i === active ? (
                        <WorldGlobe />
                      ) : null
                    ) : (
                      <Image src={c.image} alt="" fill sizes="(max-width: 820px) 0px, 45vw" quality={75} style={{ objectFit: "cover" }} />
                    )}
                  </span>
                </div>
              ))}
              <span className="v-mono v-ch-count">
                {String(active + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
              </span>
            </div>
            <div className="v-ch-dots">
              {chapters.map((c, i) => (
                <span key={c.title} data-active={i === active} />
              ))}
            </div>
          </div>

          <ol ref={list} className="v-ch-list">
            {chapters.map((c, i) => (
              <li key={c.title} data-ch={i} className="v-ch-item" data-active={i === active}>
                <span className="v-mono v-ch-no">{pad3(i + 1)}</span>
                <h3 className="v-ch-title">{c.title}</h3>
                <span className="v-ch-inline" aria-hidden>
                  <span data-globe={"visual" in c} data-growth={"visual" in c && c.visual === "growth"}>
                    {"visual" in c ? (
                      c.visual === "growth" ? (
                        <GrowthCard active={i === active} />
                      ) : (
                        <MobileGlobe />
                      )
                    ) : (
                      <Image src={c.image} alt="" fill sizes="(max-width: 820px) 90vw, 0px" quality={70} style={{ objectFit: "cover" }} />
                    )}
                  </span>
                </span>
                <p className="v-ch-text">{c.body}</p>
                <p className="v-ch-label">{c.tagLabel}</p>
                <ul className="v-ch-tags">
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

    </>
  );
}

/** The globe in a block's inline image slot, mounted only on phone widths (the desktop frame has its own). */
function MobileGlobe() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const update = () => setShow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return show ? <WorldGlobe /> : null;
}

/** The quote block about Shivam: photo, summary and Instagram handle. Sits after the Process section. */
export function OriginQuote() {
  return (
    <section className="v-sec v-oquote" aria-label="About Shivam">
      <div className="v-oquote-photo">
        <Image
          src={photos.about.src}
          alt={photos.about.alt}
          fill
          sizes="(max-width: 820px) 60vw, 240px"
          quality={70}
          style={{ objectFit: "cover", objectPosition: photos.about.position }}
        />
      </div>
      <div>
        <span aria-hidden className="v-oquote-mark">
          &ldquo;
        </span>
        <p data-reveal className="v-oquote-big">
          {origin.quote.heading}
        </p>
        <p data-reveal className="v-oquote-small">
          {origin.quote.body}
        </p>
        <div className="v-oquote-by">
          <p style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>{person.name}</p>
          <p style={{ margin: "2px 0 12px", fontSize: 13, color: "#8A8D96" }}>Editor &amp; developer · Founder, VzualVibe</p>
          {instagram ? (
            <a className="v-oquote-handle" href={instagram.href} target="_blank" rel="noreferrer">
              <span aria-hidden className="v-oquote-ig" />
              {instagram.handle}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
