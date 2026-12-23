import { type SyntheticEvent } from "react";
import type { IImageLoadState } from "../types.js";
interface IImageLoadHandlers {
    onLoad: (event: SyntheticEvent<HTMLImageElement>) => void;
    onError: () => void;
}
/** Tracks whether the image at `src` has loaded and its natural size; a new `src` starts loading again. */
export declare function useImageLoad(src: string): readonly [IImageLoadState, IImageLoadHandlers];
export {};
