import { reels, type ReelId } from "@/data/portfolio";

/** "04 / WORK ——— 00:01:10:00" header used at the top of every reel. */
export function ReelHeader({ id, tone = "ash" }: { id: ReelId; tone?: "ash" | "bone" }) {
  const r = reels.find((x) => x.id === id)!;
  return (
    <div data-reveal-header className={`mono flex items-center gap-4 ${tone === "ash" ? "text-ash" : "text-bone/80"}`}>
      <span>
        {r.no} / {r.name.toUpperCase()}
      </span>
      <span className="h-px flex-1 bg-current opacity-30" aria-hidden />
      <span className="tabular-nums">{r.timecode}</span>
    </div>
  );
}
