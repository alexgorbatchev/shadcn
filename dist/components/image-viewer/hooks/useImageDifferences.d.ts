import { type RefObject } from "react";
import type { ImageDifferenceState } from "../types.js";
interface IUseImageDifferencesOptions {
    /** Identifies the image pair; results are cached per pair for the component's lifetime. */
    pairKey: string;
    /** Compute differences once this becomes true for a pair. */
    enabled: boolean;
    /** Both images have loaded. */
    loaded: boolean;
    /** Why an image failed to load, which makes its pixels unavailable. */
    loadFailure?: string;
    beforeRef: RefObject<HTMLImageElement | null>;
    afterRef: RefObject<HTMLImageElement | null>;
}
/**
 * Probes pixel readability once both images load, then measures differences the first time highlighting is enabled
 * for an image pair. Pending work is cancelled when the pair changes or the component unmounts.
 */
export declare function useImageDifferences({ pairKey, enabled, loaded, loadFailure, beforeRef, afterRef, }: IUseImageDifferencesOptions): ImageDifferenceState;
export {};
