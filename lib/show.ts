/** Content marked "TODO…" in data/portfolio.ts is hidden on the live page instead of printed. */
export const isTodo = (v?: string | null) => !v || v.trim().toUpperCase().startsWith("TODO");
export const shown = (v?: string | null) => (isTodo(v) ? null : v!);
