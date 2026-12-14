"use client";

import Image from "next/image";
import { useRef } from "react";
import type { WorkItem } from "@/data/portfolio";
import { shown } from "@/lib/show";
import { useSite } from "@/lib/store";

const heights: Record<WorkItem["aspect"], string> = {
  "9/16": "lg:h-[56svh]",
  "1/1": "lg:h-[44svh]",
  "16/9": "lg:h-[36svh]",
};

/** A project card: poster (next/image), muted preview on hover, scramble title, Accordion-style credits. */
export function WorkCard({ item, index, onOpen }: { item: WorkItem; index: number; onOpen: (i: WorkItem) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const touch = useSite((s) => s.touch);
  const motion = useSite((s) => s.motion);

  const play = () => {
    const v = video.current;
    if (!v || touch || !motion) return;
    if (!v.src) v.src = item.preview;
    v.currentTime = 0;
    void v.play().catch(() => undefined);
    v.style.opacity = "1";
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.style.opacity = "0";
  };

  const credits = [item.role, shown(item.client), item.platform, shown(item.year)].filter(Boolean);
  const sizes =
    item.aspect === "16/9" ? "(min-width:1024px) 40vw, 100vw" : item.aspect === "1/1" ? "(min-width:1024px) 30vw, 50vw" : "(min-width:1024px) 22vw, 50vw";

  return (
    <article data-card data-aspect={item.aspect} className="group shrink-0 lg:w-auto" data-category={item.category}>
      <button
        type="button"
        data-cursor="play"
        onClick={() => onOpen(item)}
        onPointerEnter={play}
        onPointerLeave={stop}
        onFocus={play}
        onBlur={stop}
        className={`relative block w-full overflow-hidden rounded-xl bg-black/30 ${heights[item.aspect]} lg:w-auto`}
        style={{ aspectRatio: item.aspect }}
      >
        <Image
          src={item.poster}
          alt=""
          fill
          sizes={sizes}
          quality={70}
          className="object-cover transition-transform duration-700 ease-[var(--ease-cut)] group-hover:scale-[1.03]"
        />
        <video
          ref={video}
          muted
          playsInline
          loop
          preload="none"
          aria-hidden
          tabIndex={-1}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300"
        />
        <span className="mono absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[0.62rem] text-bone backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        {item.metric && shown(item.metric) && (
          <span className="mono absolute right-3 top-3 rounded-full bg-bone px-2 py-1 text-[0.62rem] text-black">{item.metric}</span>
        )}
        <span className="mono absolute bottom-3 left-3 flex items-center gap-2 text-[0.62rem] text-bone opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="size-1.5 rounded-full bg-signal" /> Play case<span className="sr-only">: “{item.title}”</span>
        </span>
      </button>
      <h3 data-scramble className="loud mt-4 text-sm tracking-[0.12em] text-bone sm:text-base">
        {item.title}
      </h3>
      <p className="mono mt-1.5 text-bone/65">{credits.join(" · ")}</p>
    </article>
  );
}
