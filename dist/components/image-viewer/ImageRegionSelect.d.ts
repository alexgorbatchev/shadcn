import { type ReactElement } from "react";
import type { IImageRect, INormalizedImagePoint } from "./types.js";
export interface IImageRegionSelectProps {
    /** The placed region, drawn until it changes or is removed. */
    region?: IImageRect;
    /** Receives each placed region in normalized image coordinates, each value from 0 to 1. */
    onRegionChange: (region: IImageRect) => void;
    /** Runs when a new drag or click starts on the image, with its normalized start point. */
    onStart?: (point: INormalizedImagePoint) => void;
}
/**
 * Region tool for an `ImageViewer` overlay. A drag with one pointer draws a region; a click without a drag places a
 * region half the image's size centred on the click, and a second click before anything else changes it makes the two
 * clicks opposite corners, the non-drag alternative WCAG 2.5.7 asks for. Pair it with `applyImageRegionKey` and
 * `placeImageRegion` on the stage's keys and `ImageRegionFields` for typed values. Render it only while the person has
 * turned a region tool on, so pans and pinches stay navigation otherwise. Its pointer is kept from panning the stage; a
 * second finger cancels the drawing and pinch-zooms instead.
 */
export declare function ImageRegionSelect({ region, onRegionChange, onStart }: IImageRegionSelectProps): ReactElement;
