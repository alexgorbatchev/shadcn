import { createContext } from "react";

/** The viewport element of the nearest scroll area, or `null` outside one and until it mounts. */
export const ScrollViewportContext = createContext<HTMLElement | null>(null);
