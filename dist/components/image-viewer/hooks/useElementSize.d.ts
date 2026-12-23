import { type RefObject } from "react";
import type { IImageSize } from "../types.js";
/** Tracks an element's client size, which excludes borders and scrollbars. */
export declare function useElementSize(target: RefObject<HTMLElement | null> | HTMLElement | null): IImageSize | undefined;
