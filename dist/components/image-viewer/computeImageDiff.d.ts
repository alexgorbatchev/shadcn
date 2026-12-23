import type { IImageDiff, IImageDiffAccumulator, IImageDiffOptions, IImagePixels } from "./types.js";
/**
 * Creates an incremental pixel comparison for images of the given size, so callers can feed rows in slices and yield
 * between them. Every row must be added exactly once before `finish`.
 */
export declare function createImageDiffAccumulator(width: number, height: number, { threshold, cellSize, minChangedPixels, }?: IImageDiffOptions): IImageDiffAccumulator;
/**
 * Compares two equally sized RGBA images pixel by pixel. A pixel changes when any premultiplied channel differs by more
 * than the threshold; changed pixels are aggregated into cells, and touching cells (including diagonally) form regions.
 */
export declare function computeImageDiff(before: IImagePixels, after: IImagePixels, options?: IImageDiffOptions): IImageDiff;
