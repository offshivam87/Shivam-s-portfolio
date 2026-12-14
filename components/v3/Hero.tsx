import Image from "next/image";
import { Fragment } from "react";
import { person } from "@/data/portfolio";

const editTools = ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"];
const codeTools = ["Next.js", "React", "Node.js", "MongoDB", "GSAP"];

/** Repeat a run of words enough times that a -50% loop never shows a gap. */
function Ticker({ words, dir, speed, className }: { words: string[]; dir: "left" | "right"; speed: string; className: string }) {
  const run = (
    <span>
      {words.map((w) => (
        <Fragment key={w}>
          {w.toUpperCase()}
          <b className="v-star">✦</b>
        </Fragment>
      ))}
    </span>
  );
  return (
    <div className={`v-line v-ticker ${className}`} aria-hidden>
      <div className="v-track" data-dir={dir} style={{ ["--v-speed" as string]: speed }}>
        {Array.from({ length: 12 }, (_, i) => (
          <Fragment key={i}>{run}</Fragment>
        ))}
      </div>
    </div>
  );
}

/**
 * HERO. Paper white, two giant marquee lines crossing behind the cut-out
 * (VIDEO EDITOR → left, WEBSITE DEVELOPER → right), two tool tickers, the photo on top.
 * The bottom ticker sits behind the photo too: the photo stays opaque down to 77% of its height.
 */
export function Hero() {
  return (
    <header id="top" className="v-hero">
      <h1 className="sr-only">
        {person.name}, video editor and website developer from {person.location}
      </h1>

      <Ticker words={editTools} dir="right" speed="60s" className="v-l1" />

      <div className="v-line v-giant v-g1" aria-hidden>
        <div className="v-track" data-dir="left" style={{ ["--v-speed" as string]: "40s" }}>
          {Array.from({ length: 6 }, (_, i) => (
            <Fragment key={i}>
              <span className="v-o">Video</span>
              <span className="v-it">Editor</span>
            </Fragment>
          ))}
        </div>
      </div>
      <div className="v-line v-giant v-g2" aria-hidden>
        <div className="v-track" data-dir="right" style={{ ["--v-speed" as string]: "46s" }}>
          {Array.from({ length: 6 }, (_, i) => (
            <Fragment key={i}>
              <span className="v-solid">Website</span>
              <span className="v-o">Developer</span>
            </Fragment>
          ))}
        </div>
      </div>

      <Ticker words={codeTools} dir="left" speed="55s" className="v-l2" />

      <Image
        src="/images/hero-cutout.png"
        alt="Shivam Mishra wearing a black headset with a mic, in a cream and navy sweatshirt, smiling at the camera"
        width={1334}
        height={1106}
        sizes="(max-width: 820px) 165vw, 92vw"
        quality={80}
        preload
        fetchPriority="high"
        className="v-portrait"
      />

      <div className="v-hero-meta" aria-hidden>
        <span>{person.locationShort.toUpperCase()} · 26.76°N 83.37°E</span>
        <span>SCROLL ↓</span>
      </div>
    </header>
  );
}
