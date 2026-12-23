import type { ReactElement } from "react";
import type { IImageDiff } from "./types.js";
interface IImageDifferenceOverlayProps {
    diff: IImageDiff;
    /** Index of the currently stepped-to changed region, emphasized more strongly than the rest. */
    activeIndex?: number;
}
/** Outlines changed regions over the after image box; percentages keep the outlines aligned at every zoom level. */
export declare function ImageDifferenceOverlay({ diff, activeIndex }: IImageDifferenceOverlayProps): ReactElement;
export {};
