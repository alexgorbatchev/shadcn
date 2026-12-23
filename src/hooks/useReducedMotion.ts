import { useMediaQuery } from "./useMediaQuery.js";

/** Whether the user asks for reduced motion, for animation that CSS cannot stop, such as a canvas or a scripted scroll. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
