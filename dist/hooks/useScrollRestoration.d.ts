import { type RefObject } from "react";
/**
 * Preserves and restores scroll position inside a custom scroll container across browser Back/Forward navigations
 * (including when route content loads asynchronously), and resets scroll to the top on new forward navigations.
 */
export declare function useScrollRestoration(containerRef: RefObject<HTMLElement | null>, enabled?: boolean): void;
