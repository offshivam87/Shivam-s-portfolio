"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { lens, lensSites, useLensIndex } from "@/lib/lens";
import { useInView } from "@/lib/useInView";
import { useSite } from "@/lib/store";

const GlassCube = dynamic(() => import("@/components/three/GlassCube"), { ssr: false });
const shotUrls = lensSites.map((s) => s.screenshot!);

/** The lens stage: static screenshot first, the glass cube on top once it is near the viewport. */
export function Lens() {
  const ref = useRef<HTMLDivElement>(null);
  const shot = useLensIndex();
  const motion = useSite((s) => s.motion);
  const lowPower = useSite((s) => s.lowPower);
  const near = useInView(ref, { rootMargin: "300px", once: true });
  const visible = useInView(ref);
  const use3D = motion && !lowPower && near;

  // Hover / focus on a (server-rendered) site row swaps what the lens shows.
  useEffect(() => {
    const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-site]"));
    const on = (e: Event) => lens.focus((e.currentTarget as HTMLElement).dataset.site!);
    rows.forEach((r) => {
      r.addEventListener("pointerenter", on);
      r.addEventListener("focusin", on);
    });
    return () =>
      rows.forEach((r) => {
        r.removeEventListener("pointerenter", on);
        r.removeEventListener("focusin", on);
      });
  }, []);

  const site = lensSites[shot];
  return (
    <div ref={ref} className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-panel lg:aspect-auto lg:h-full">
      <Image
        src={site.screenshot!}
        alt={`Screenshot of the ${site.name} website`}
        fill
        sizes="(min-width:1024px) 50vw, 100vw"
        quality={70}
        className={`object-cover object-top transition-opacity duration-500 ${use3D ? "opacity-0" : "opacity-100"}`}
      />
      {use3D && <GlassCube urls={shotUrls} index={shot} active={visible} />}
      <p className="mono absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[0.62rem] text-bone backdrop-blur">
        Through the lens · {site.name}
      </p>
    </div>
  );
}
