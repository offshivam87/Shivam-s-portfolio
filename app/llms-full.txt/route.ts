import { fullMarkdown } from "@/lib/content";

// Generated from data/portfolio.ts at build time, so it never drifts from the page.
export function GET() {
  return new Response(fullMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
