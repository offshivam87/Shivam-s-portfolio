import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { person } from "@/data/portfolio";

export const alt = "Shivam Mishra — Full-Stack Developer, Video Editor & Motion Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/hero-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#050505", color: "#F1ECE4" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 660 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, letterSpacing: 4, color: "#8A857E" }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, background: "#FF5A1F" }} />
            REC — EDITOR. MOTION. CODE.
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 112, lineHeight: 0.95, letterSpacing: -3 }}>{person.firstName}</div>
            <div style={{ fontSize: 112, lineHeight: 0.95, letterSpacing: -3, fontStyle: "italic", marginLeft: 70 }}>{person.lastName}</div>
            <div style={{ marginTop: 30, fontSize: 30, color: "#F1ECE4" }}>I cut stories. Then I code them.</div>
          </div>
          <div style={{ fontSize: 20, letterSpacing: 3, color: "#8A857E" }}>
            VIDEO EDITOR · MOTION DESIGNER · FULL-STACK DEVELOPER
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 540, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={540} height={720} style={{ objectFit: "cover", width: 540, height: 630, opacity: 0.9 }} alt="" />
          <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(90deg, #050505 0%, rgba(5,5,5,0) 45%)" }} />
        </div>
      </div>
    ),
    size,
  );
}
