import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Source for the share image (app/opengraph-image.jpg). Not a route: render it once and save it as
 * JPEG, because WhatsApp skips share images much over ~300 KB and this PNG is ~3x that. To change
 * it: add a temporary route that returns renderShareImage(), open it, convert the PNG to a JPG.
 */
export const size = { width: 1200, height: 630 };

/** `fontDir`: a folder with InterTight-500.ttf and InterTight-700.ttf (Google Fonts, OFL). */
export async function renderShareImage(fontDir: string) {
  const [medium, bold] = await Promise.all([
    readFile(join(fontDir, "InterTight-500.ttf")),
    readFile(join(fontDir, "InterTight-700.ttf")),
  ]);
  const photo = await readFile(join(process.cwd(), "public/images/about-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FAFAF8", color: "#0B0B0C", fontFamily: "Inter Tight", fontWeight: 500 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 0 56px 68px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, letterSpacing: 3, color: "#55565B" }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, background: "#FF5A1F" }} />
            GORAKHPUR · INDIA · WORKING WORLDWIDE
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -5 }}>Shivam Mishra</div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 26 }}>
              <div style={{ display: "flex", padding: "6px 22px 10px", borderRadius: 999, background: "#FF5A1F", color: "#fff", fontSize: 48, fontWeight: 700, letterSpacing: -2 }}>
                Video Editor
              </div>
              <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: -2 }}>&amp;</div>
            </div>
            <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: -2, marginTop: 8 }}>Website Developer</div>
          </div>
          <div style={{ display: "flex", gap: 14, fontSize: 22, color: "#55565B" }}>
            <div style={{ display: "flex", padding: "8px 16px", borderRadius: 999, border: "2px solid #E4E4E0" }}>Reels &amp; YouTube</div>
            <div style={{ display: "flex", padding: "8px 16px", borderRadius: 999, border: "2px solid #E4E4E0" }}>Motion graphics</div>
            <div style={{ display: "flex", padding: "8px 16px", borderRadius: 999, border: "2px solid #E4E4E0" }}>Next.js websites</div>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", width: 440, height: 630, padding: "40px 40px 40px 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={400} height={550} style={{ objectFit: "cover", width: 400, height: 550, borderRadius: 28, filter: "grayscale(1)" }} alt="" />
          <div style={{ position: "absolute", left: 24, bottom: 64, display: "flex", padding: "10px 18px", borderRadius: 999, background: "#0B0B0C", color: "#fff", fontSize: 22, fontWeight: 600 }}>
            Founder, VzualVibe
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: medium, weight: 500, style: "normal" },
        { name: "Inter Tight", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
