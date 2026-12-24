import { createContext } from "react";
import type { IToolbarOverflowContext } from "./types.js";

/** Null in a toolbar whose controls never move into a menu. */
export const ToolbarOverflowContext = createContext<IToolbarOverflowContext | null>(null);
