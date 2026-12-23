import type { IImageRect, INormalizedImagePoint } from "./types.js";
/** How far one arrow press moves or resizes a placed region, as a fraction of the image. */
export declare const IMAGE_REGION_STEP = 0.05;
/** The smallest width or height a placed region keeps, as a fraction of the image. */
export declare const MIN_IMAGE_REGION_SIZE = 0.01;
/** Keeps a region inside the image and at least the minimum size. */
export declare function clampImageRegion(region: IImageRect): IImageRect;
/**
 * Places a region half the image's width and height, centred on `center` and kept inside the image. Without a center
 * it sits in the image's middle, as Enter places it on a focused stage.
 */
export declare function placeImageRegion(center?: INormalizedImagePoint): IImageRect;
/** The region whose opposite corners are two clicked points. */
export declare function getImageRegionFromCorners(first: INormalizedImagePoint, second: INormalizedImagePoint): IImageRect;
/**
 * Applies an arrow key to a placed region: an arrow moves it by one step and Shift with an arrow resizes it, growing
 * to the right and down and shrinking from there. Returns undefined for any other key, so the stage keeps panning.
 */
export declare function applyImageRegionKey(region: IImageRect, key: string, isResize: boolean, step?: number): IImageRect | undefined;
/** A region's text form, which is also its accessible name: "Region 60% × 50% at 25%, 25%". */
export declare function formatImageRegion(region: IImageRect): string;
