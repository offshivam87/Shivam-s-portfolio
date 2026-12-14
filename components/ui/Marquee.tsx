type Item = { text: string; style: "solid" | "outline" | "italic" };

/** Mixed marquee: solid / outline / italic words, CSS-only (pauses when Motion is off). Decorative: give screen readers the text elsewhere. */
export function Marquee({
  items,
  className = "",
  speed = 40,
  reverse = false,
}: {
  items: readonly Item[];
  className?: string;
  speed?: number;
  reverse?: boolean;
}) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...items, ...items].map((it, i) => (
        <span key={i} className="flex items-center">
          <span
            className={
              it.style === "solid"
                ? "loud tracking-[0.06em]"
                : it.style === "outline"
                  ? "loud outline-text tracking-[0.06em]"
                  : "display italic normal-case tracking-normal"
            }
          >
            {it.text}
          </span>
          <span className="mx-[0.35em] opacity-40" aria-hidden>
            —
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <div
        className="marquee"
        data-reverse={reverse || undefined}
        style={{ ["--marquee-speed" as string]: `${speed}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
