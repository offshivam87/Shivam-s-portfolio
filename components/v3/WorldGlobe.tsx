"use client";

import { useEffect, useRef } from "react";
import { useSite } from "@/lib/store";
import { LAND_DOTS } from "./landDots";

type Place = { label: string; lat: number; lon: number; home?: boolean };

/** Home first; every other place gets an arc from home. */
const PLACES: Place[] = [
  { label: "Gorakhpur", lat: 26.76, lon: 83.37, home: true },
  { label: "Australia", lat: -33.87, lon: 151.21 },
  { label: "USA", lat: 40.71, lon: -74.0 },
];

const RAD = Math.PI / 180;
const TILT = -18 * RAD; // tip the north pole toward the viewer a little

/** lon/lat (+ height above the surface) → rotated 3D point; z > 0 faces the viewer. */
function project(lon: number, lat: number, spin: number, h = 1) {
  const la = lat * RAD;
  const lo = lon * RAD + spin;
  const x = Math.cos(la) * Math.sin(lo) * h;
  const y = Math.sin(la) * h;
  const z = Math.cos(la) * Math.cos(lo) * h;
  // tilt around the x axis
  return { x, y: y * Math.cos(TILT) - z * Math.sin(TILT), z: y * Math.sin(TILT) + z * Math.cos(TILT) };
}

/** Points along the great circle from a to b, lifted into an arc. */
function arcPoints(a: Place, b: Place, steps = 48) {
  const toV = (p: Place) => [Math.cos(p.lat * RAD) * Math.cos(p.lon * RAD), Math.cos(p.lat * RAD) * Math.sin(p.lon * RAD), Math.sin(p.lat * RAD)];
  const va = toV(a);
  const vb = toV(b);
  const omega = Math.acos(Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const pts: { lon: number; lat: number; h: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s1 = Math.sin((1 - t) * omega) / Math.sin(omega);
    const s2 = Math.sin(t * omega) / Math.sin(omega);
    const v = [s1 * va[0] + s2 * vb[0], s1 * va[1] + s2 * vb[1], s1 * va[2] + s2 * vb[2]];
    pts.push({ lat: Math.asin(v[2]) / RAD, lon: Math.atan2(v[1], v[0]) / RAD, h: 1 + Math.sin(Math.PI * t) * 0.22 });
  }
  return pts;
}

const ARCS = PLACES.filter((p) => !p.home).map((p) => arcPoints(PLACES[0], p));

/**
 * A slowly spinning dotted globe with arcs from Gorakhpur to the countries Shivam has clients in.
 * Plain canvas, no libraries. It only animates while on screen, and stands still with Motion off.
 */
export function WorldGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useSite((s) => s.motion);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!motion) draw(performance.now());
    });
    ro.observe(el);

    // start with India facing the viewer
    let spin = -83 * RAD;
    let raf = 0;
    let last = performance.now();
    let visible = true;

    const draw = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (motion) spin += dt * 0.00012;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const r = Math.min(w, h) * 0.4;
      const cx = w / 2;
      const cy = h / 2;

      // sphere body + rim glow
      const body = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
      body.addColorStop(0, "#1d1d21");
      body.addColorStop(1, "#0e0e10");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // land dots, front side only, fading toward the edge
      for (let i = 0; i < LAND_DOTS.length; i += 2) {
        const p = project(LAND_DOTS[i], LAND_DOTS[i + 1], spin);
        if (p.z <= 0) continue;
        ctx.fillStyle = `rgba(239,239,237,${0.18 + p.z * 0.55})`;
        ctx.fillRect(cx + p.x * r - 0.9, cy - p.y * r - 0.9, 1.8, 1.8);
      }

      // arcs, drawn in a travelling "comet" so they feel alive
      const phase = motion ? (now / 2600) % 1 : 1;
      ARCS.forEach((pts, k) => {
        const head = motion ? (phase + k * 0.5) % 1 : 1;
        for (let i = 1; i < pts.length; i++) {
          const t = i / (pts.length - 1);
          const a = project(pts[i - 1].lon, pts[i - 1].lat, spin, pts[i - 1].h);
          const b = project(pts[i].lon, pts[i].lat, spin, pts[i].h);
          if (a.z < -0.15 && b.z < -0.15) continue;
          const lit = motion ? Math.max(0, 1 - Math.abs(t - head) * 3.2) : 0;
          ctx.strokeStyle = `rgba(255,90,31,${0.35 + lit * 0.65})`;
          ctx.lineWidth = 1.2 + lit * 1.4;
          ctx.beginPath();
          ctx.moveTo(cx + a.x * r, cy - a.y * r);
          ctx.lineTo(cx + b.x * r, cy - b.y * r);
          ctx.stroke();
        }
      });

      // markers + labels
      const pulse = motion ? (now / 1400) % 1 : 0;
      ctx.font = "600 12px ui-sans-serif, system-ui, sans-serif";
      ctx.textBaseline = "middle";
      for (const place of PLACES) {
        const p = project(place.lon, place.lat, spin);
        if (p.z <= 0.02) continue;
        const x = cx + p.x * r;
        const y = cy - p.y * r;
        const color = place.home ? "#efefed" : "#ff5a1f";
        if (motion) {
          ctx.strokeStyle = place.home ? `rgba(239,239,237,${1 - pulse})` : `rgba(255,90,31,${1 - pulse})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 4 + pulse * 12, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        const tw = ctx.measureText(place.label).width;
        ctx.globalAlpha = Math.min(1, p.z * 3);
        ctx.fillStyle = "rgba(255,255,255,0.92)";
        ctx.beginPath();
        ctx.roundRect(x + 10, y - 11, tw + 16, 22, 11);
        ctx.fill();
        ctx.fillStyle = "#0b0b0c";
        ctx.fillText(place.label, x + 18, y + 0.5);
        ctx.globalAlpha = 1;
      }

      if (motion && visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [motion]);

  return <canvas ref={canvas} className="v-globe" aria-hidden />;
}
