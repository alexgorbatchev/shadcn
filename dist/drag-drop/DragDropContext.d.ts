import type { IDragDropContext, IDragDropSourceContext } from "./types.js";
export declare const DragDropContext: import("react").Context<IDragDropContext | null>;
/** What drag sources read: it leaves out the hovered target, so moving over targets never renders every source. */
export declare const DragDropSourceContext: import("react").Context<IDragDropSourceContext | null>;
