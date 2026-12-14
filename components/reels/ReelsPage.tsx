/** The earlier dark, reel-by-reel home page (before v3). Not routed; kept for reference. */
import { Suspense, type ReactNode } from "react";
import { Reel00Rendering } from "@/components/reels/Reel00Rendering";
import { Reel01ColdOpen } from "@/components/reels/Reel01ColdOpen";
import { Reel02Origin } from "@/components/reels/Reel02Origin";
import { Reel03Craft } from "@/components/reels/Reel03Craft";
import { Reel04Work } from "@/components/reels/Reel04Work";
import { Reel05Code } from "@/components/reels/Reel05Code";
import { Reel06VzualVibe } from "@/components/reels/Reel06VzualVibe";
import { Reel07Process } from "@/components/reels/Reel07Process";
import { Reel08Bts } from "@/components/reels/Reel08Bts";
import { Reel09Journey } from "@/components/reels/Reel09Journey";
import { Reel10Credits } from "@/components/reels/Reel10Credits";
import { PinnedStage } from "@/components/reels/pinned/PinnedStage";
import { NavPill } from "@/components/ui/NavPill";
import { Playhead } from "@/components/ui/Playhead";
import { Cursor } from "@/components/ui/Cursor";
import { Toggles } from "@/components/ui/Toggles";
import { personJsonLd } from "@/lib/content";

export function ReelsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, "\\u003c") }}
      />
      {/* the stage: Suite Black, hard-cut to Render Blue for the Work reel */}
      <div id="stage" className="stage" data-cut="black" aria-hidden />
      <div id="flash" className="pointer-events-none fixed inset-0 z-[80] bg-white opacity-0" aria-hidden />
      <div className="hairline-grid" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} />
        ))}
      </div>

      <a
        href="#work"
        className="mono fixed left-4 top-4 z-[96] -translate-y-20 rounded-full bg-bone px-4 py-2 text-black focus:translate-y-0"
      >
        Skip to the work
      </a>

      <Reel00Rendering />
      <NavPill />

      <main className="relative z-[1]">
        <Reel01ColdOpen />

        {/* Origin + Craft share one pinned portrait */}
        <Lazy>
          <div className="relative">
            <div className="pointer-events-none absolute inset-0">
              <PinnedStage />
            </div>
            <Reel02Origin />
            <Reel03Craft />
          </div>
        </Lazy>

        <Lazy><Reel04Work /></Lazy>
        <Lazy><Reel05Code /></Lazy>
        <Lazy><Reel06VzualVibe /></Lazy>
        <Lazy><Reel07Process /></Lazy>
        <Lazy><Reel08Bts /></Lazy>
        <Lazy><Reel09Journey /></Lazy>
        <Lazy><Reel10Credits /></Lazy>
      </main>

      <Toggles className="tone-aware fixed bottom-9 right-4 z-40 hidden lg:flex" />
      <Playhead />
      <Cursor />
    </>
  );
}

/**
 * Each reel is its own Suspense boundary. The HTML is fully server-rendered, but React can
 * hydrate the reels one by one in small, interruptible tasks instead of one long task.
 */
function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
