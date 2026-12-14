"use client";

import { store, useSite } from "@/lib/store";

const colors = [
  { name: "Bone", value: "#F1ECE4" },
  { name: "Signal", value: "#FF5A1F" },
  { name: "Blue", value: "#2A5BFF" },
  { name: "Violet", value: "#7B3CFF" },
  { name: "Pink", value: "#FF4FD8" },
];

/** "Customize me": visitors change the hero particles' colour, speed and wave. */
export function PlaygroundPanel() {
  const color = useSite((s) => s.particleColor);
  const speed = useSite((s) => s.particleSpeed);
  const wave = useSite((s) => s.waveAmount);

  return (
    <div className="glass rounded-2xl p-5">
      <p className="mono flex items-center justify-between text-ash">
        Playground <span className="text-bone/60">tweaks the hero ↑</span>
      </p>
      <fieldset className="mt-4">
        <legend className="mono text-[0.62rem] text-ash">Particle color</legend>
        <div className="mt-2 flex gap-2">
          {colors.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-label={c.name}
              aria-pressed={color === c.value}
              onClick={() => store.set({ particleColor: c.value })}
              className={`size-7 rounded-full border-2 transition-transform ${color === c.value ? "scale-110 border-bone" : "border-transparent"}`}
              style={{ background: c.value }}
            />
          ))}
        </div>
      </fieldset>
      <label className="mt-4 block">
        <span className="mono flex justify-between text-[0.62rem] text-ash">
          Speed <span className="tabular-nums text-bone/70">{speed.toFixed(1)}×</span>
        </span>
        <input
          type="range"
          min={0}
          max={3}
          step={0.1}
          value={speed}
          onChange={(e) => store.set({ particleSpeed: Number(e.target.value) })}
          className="mt-2 w-full accent-[var(--signal)]"
        />
      </label>
      <label className="mt-3 block">
        <span className="mono flex justify-between text-[0.62rem] text-ash">
          Wave <span className="tabular-nums text-bone/70">{Math.round(wave * 100)}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={1.5}
          step={0.05}
          value={wave}
          onChange={(e) => store.set({ waveAmount: Number(e.target.value) })}
          className="mt-2 w-full accent-[var(--signal)]"
        />
      </label>
    </div>
  );
}
