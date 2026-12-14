import { createContext } from "react";
import type { IDragDropContext, IDragDropSourceContext } from "./types.js";

export const DragDropContext = createContext<IDragDropContext | null>(null);
/** What drag sources read: it leaves out the hovered target, so moving over targets never renders every source. */
export const DragDropSourceContext = createContext<IDragDropSourceContext | null>(null);
