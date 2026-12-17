"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSite } from "@/lib/store";

type Tok = [text: string, cls?: string];

/** The file shown in the "Two editors" code window, as coloured tokens. */
const code: Tok[] = [
  ["// one file feeds the site, SEO and /llms.txt", "v-c"],
  ["\n"],
  ["export const", "v-k"],
  [" person = {\n  name: "],
  ['"Shivam Mishra"', "v-s"],
  [",\n  roles: ["],
  ['"Video Editor"', "v-s"],
  [", "],
  ['"Motion Designer"', "v-s"],
  [",\n          "],
  ['"Full-Stack Developer"', "v-s"],
  ["],\n  location: "],
  ['"Gorakhpur, India"', "v-s"],
  [",\n};\n\n"],
  ["export const", "v-k"],
  [" stack = {\n  frontend: ["],
  ['"Next.js"', "v-s"],
  [", "],
  ['"React"', "v-s"],
  [", "],
  ['"GSAP"', "v-s"],
  ["],\n  backend:  ["],
  ['"Node.js"', "v-s"],
  [", "],
  ['"Express"', "v-s"],
  [", "],
  ['"MongoDB"', "v-s"],
  ["],\n  ai:       ["],
  ['"Gemini"', "v-s"],
  [", "],
  ['"LangChain"', "v-s"],
  [", "],
  ['"RAG"', "v-s"],
  ["],\n};"],
];

const full = code.map(([t]) => t).join("");
const total = full.length;

/**
 * Types the file out, waits, wipes it and starts again.
 * Runs only while on screen; with Motion off it simply shows the whole file.
 */
export function CodeTyper() {
  const motion = useSite((s) => s.motion);
  const box = useRef<HTMLPreElement>(null);
  const [n, setN] = useState(total);

  useEffect(() => {
    if (!motion) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let i = 0;
    let visible = false;

    const step = () => {
      if (!visible) return;
      if (i <= total) {
        setN(i);
        const ch = full[i - 1];
        // a little human rhythm: quick on letters, a beat on new lines and after punctuation
        const delay = ch === "\n" ? 120 : ch === "," || ch === "{" ? 70 : 14 + Math.random() * 26;
        i += 1;
        timer = setTimeout(step, delay);
      } else {
        // hold the finished file, then clear and type it again
        timer = setTimeout(() => {
          i = 0;
          setN(0);
          timer = setTimeout(step, 500);
        }, 2600);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) step();
      if (!visible) clearTimeout(timer);
    });
    io.observe(box.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [motion]);

  const shown = useMemo(() => {
    const out: { t: string; cls?: string }[] = [];
    let left = motion ? n : total; // Motion off: the whole file
    for (const [t, cls] of code) {
      if (left <= 0) break;
      out.push({ t: t.slice(0, left), cls });
      left -= t.length;
    }
    return out;
  }, [n, motion]);

  return (
    <pre
      ref={box}
      className="v-mono"
      aria-label={full}
      style={{ margin: 0, minHeight: 330, padding: "14px 18px", fontSize: 12, lineHeight: 1.75, color: "#E6E6E6", whiteSpace: "pre", overflow: "hidden" }}
    >
      <span aria-hidden>
        {shown.map((s, i) => (s.cls ? <span key={i} className={s.cls}>{s.t}</span> : s.t))}
        <span data-caret style={{ display: "inline-block", width: 7, height: 14, marginLeft: 2, verticalAlign: -2, background: "var(--v-orange)" }} />
      </span>
    </pre>
  );
}
