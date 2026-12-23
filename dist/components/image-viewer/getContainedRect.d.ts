import type { IImageRect, IImageSize } from "./types.js";
/** Centers `source` inside `frame` at the largest scale that keeps it fully visible, like `object-fit: contain`. */
export declare function getContainedRect(source: IImageSize, frame: IImageSize): IImageRect;
