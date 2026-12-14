"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
/** true on the client after hydration, false during SSR (no setState-in-effect needed). */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}
