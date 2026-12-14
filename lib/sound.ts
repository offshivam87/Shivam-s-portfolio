"use client";

/**
 * Opt-in sound, synthesised with the Web Audio API, so there are no audio files to download.
 * - click(): a short filtered tick, played on hard cuts and toggles
 * - hum(on): a low two-oscillator drone under the hero
 */
let ctx: AudioContext | null = null;
let humGain: GainNode | null = null;
let master: GainNode | null = null;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(ctx.destination);

  // Hum: two detuned sines through a lowpass
  humGain = ctx.createGain();
  humGain.gain.value = 0;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 220;
  [55, 55.6, 110.3].forEach((f, i) => {
    const o = ctx!.createOscillator();
    o.type = i === 2 ? "triangle" : "sine";
    o.frequency.value = f;
    const g = ctx!.createGain();
    g.gain.value = i === 2 ? 0.08 : 0.25;
    o.connect(g).connect(lp);
    o.start();
  });
  lp.connect(humGain).connect(master);
  return ctx;
}

export const sound = {
  enable() {
    const c = ensure();
    if (c?.state === "suspended") void c.resume();
  },
  disable() {
    sound.hum(false);
    if (ctx && ctx.state === "running") void ctx.suspend();
  },
  hum(on: boolean) {
    if (!ctx || !humGain) return;
    const t = ctx.currentTime;
    humGain.gain.cancelScheduledValues(t);
    humGain.gain.setTargetAtTime(on ? 0.06 : 0, t, 0.6);
  },
  click(strength = 1) {
    if (!ctx || !master || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.03);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2400;
    bp.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.35 * strength, t);
    src.connect(bp).connect(g).connect(master);
    src.start(t);
  },
};
