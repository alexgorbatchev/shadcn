import type { IImageSize, IImageZoomScales, ImageZoom } from "./types.js";
/** Largest zoom, as a scale: 4 rendered CSS pixels per natural image pixel. */
export declare const MAX_IMAGE_ZOOM = 4;
/** Scales that zoom in and zoom out step through, beyond the fitted scales. */
export declare const IMAGE_ZOOM_STEPS: readonly number[];
/**
 * The fitted scales of an image inside a viewport. `fit` shows the whole image without upscaling it; `fitWidth` fills
 * the viewport's width, upscaling narrow images up to `MAX_IMAGE_ZOOM`.
 */
export declare function getImageZoomScales(natural: IImageSize, viewport: IImageSize): IImageZoomScales;
/** Resolves a zoom to its scale. Numeric zooms clamp between the fitted scale and `MAX_IMAGE_ZOOM`. */
export declare function resolveImageZoomScale(zoom: ImageZoom, scales: IImageZoomScales): number;
/** Clamps a free scale, such as one from a pinch or wheel, to the zoom range. */
export declare function clampImageZoomScale(scale: number, scales: IImageZoomScales): number;
/** The next larger zoom step after `scale`, stopping at `MAX_IMAGE_ZOOM`. */
export declare function getNextImageZoom(scale: number): number;
/** The next smaller zoom step before `scale`; below the fitted scale it is `fit`. */
export declare function getPreviousImageZoom(scale: number, scales: IImageZoomScales): ImageZoom;
/**
 * The zoom an image opens at: `fit`, or `fit-width` when the image is taller than the viewport and fitting it would
 * leave more than a fifth of the width empty, so tall captures open readable and scroll vertically. It never opens narrower than `minimumWidth`, the width the image had where it was
 * opened from.
 */
export declare function getOpeningImageZoom(natural: IImageSize, viewport: IImageSize, minimumWidth?: number): ImageZoom;
/** Formats a scale as a whole percent, such as "150%". */
export declare function formatImageZoom(scale: number): string;
