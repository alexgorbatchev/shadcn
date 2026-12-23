import { type RefObject } from "react";
interface IFittingTools {
    /** Attach to the toolbar, which must not grow with its content. */
    toolbarRef: RefObject<HTMLDivElement | null>;
    /** How many leading tools fit beside the overflow button. All of them before the first measurement. */
    count: number;
}
/** Measures how many of the toolbar's equally wide buttons fit, again whenever the toolbar or its buttons resize. */
export declare function useFittingToolCount(groupSizes: readonly number[]): IFittingTools;
export {};
