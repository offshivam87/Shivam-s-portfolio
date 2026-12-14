"use client";

import { store, useSite } from "@/lib/store";
import { sound } from "@/lib/sound";

/** MOTION ON/OFF and SOUND ON/OFF. Motion is remembered; sound is always opt-in. */
export function Toggles({ className = "" }: { className?: string }) {
  const motion = useSite((s) => s.motion);
  const on = useSite((s) => s.sound);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        aria-pressed={motion}
        className="mono glass rounded-full px-3 py-2 text-bone/80 transition-colors hover:text-bone"
        onClick={() => {
          const next = !motion;
          localStorage.setItem("motion", next ? "on" : "off");
          store.set({ motion: next });
          sound.click(0.6);
        }}
      >
        Motion <span className={motion ? "text-signal" : "text-ash"}>{motion ? "on" : "off"}</span>
      </button>
      <button
        type="button"
        aria-pressed={on}
        className="mono glass rounded-full px-3 py-2 text-bone/80 transition-colors hover:text-bone"
        onClick={() => {
          const next = !on;
          if (next) sound.enable();
          else sound.disable();
          store.set({ sound: next });
          sound.click(0.6);
        }}
      >
        Sound <span className={on ? "text-signal" : "text-ash"}>{on ? "on" : "off"}</span>
      </button>
    </div>
  );
}
