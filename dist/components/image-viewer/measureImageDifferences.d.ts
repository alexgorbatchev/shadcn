import type { IImageDiff, IImageDiffOptions } from "./types.js";
export interface IMeasureImageDifferencesOptions extends IImageDiffOptions {
    signal?: AbortSignal;
    /** Milliseconds of comparison work per task before yielding to the browser. */
    sliceBudget?: number;
    /** Resolves when the browser may handle input and rendering. */
    yieldToMain?: () => Promise<void>;
    now?: () => number;
}
/** Explains why image pixels could not be read, or returns undefined for cancellation. */
export declare function describeImageReadError(error: unknown): string | undefined;
/** Checks with a one-pixel draw whether the image's pixels are readable, resolving the reason when they are not. */
export declare function getImageReadFailure(image: HTMLImageElement): Promise<string | undefined>;
/**
 * Compares two loaded images at the after image's natural size, drawing the before image inside that box with
 * `contain` scaling. Pixel rows are read and compared in slices that yield between tasks, so large screenshots do not
 * block input or rendering.
 */
export declare function measureImageDifferences(before: HTMLImageElement, after: HTMLImageElement, { signal, sliceBudget, yieldToMain: yieldTask, now, ...options }?: IMeasureImageDifferencesOptions): Promise<IImageDiff>;
