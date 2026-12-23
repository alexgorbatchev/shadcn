import type { IImageSize, IImageStageSize, ImageZoom } from "./types.js";
/**
 * Sizes the rendered image box. `fit` scales the image proportionally to fit both viewport dimensions without
 * upscaling it past its natural size; `fit-width` fills the viewport's width; a number is the scale itself, clamped to
 * the zoom range.
 */
export declare function getImageStageSize(natural: IImageSize, viewport: IImageSize, zoom: ImageZoom): IImageStageSize;
