import { llmsTxt } from "@/lib/content";

// Generated from data/portfolio.ts at build time, so it never drifts from the page.
export function GET() {
  return new Response(llmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
