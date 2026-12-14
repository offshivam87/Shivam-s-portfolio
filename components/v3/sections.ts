import { testimonials } from "@/data/portfolio";
import { isTodo } from "@/lib/show";

/** Testimonials only appear on the live site once at least one real quote exists. */
export const showTestimonials =
  process.env.NODE_ENV !== "production" || testimonials.some((t) => !isTodo(t.quote));

const order = ["what", "reel", "sites", "stack", "origin", "process", "career", "words"] as const;
const live = order.filter((s) => s !== "words" || showTestimonials);

/** "(03/08)": the running section number, recounted when a section is hidden. */
export function no(id: (typeof order)[number]) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `(${pad(live.indexOf(id) + 1)}/${pad(live.length)})`;
}
