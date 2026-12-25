import { createContext } from "react";
import type { IThemeContextValue } from "./types.js";

/** Inline previews share a document but each palette belongs to its own canvas, including its portals. */
export const ThemeRootContext = createContext<HTMLElement | null>(null);

export const ThemeContext = createContext<IThemeContextValue | null>(null);
