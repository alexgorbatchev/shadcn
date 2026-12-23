import type { INormalizedImagePoint } from "./types.js";
/**
 * Maps viewport coordinates, such as a pointer event, to a normalized image position. Pass the bounding box of the
 * ImageViewer overlay or image, which covers the rendered image exactly at every zoom level. Points outside the box
 * clamp to its edges.
 */
export declare function getNormalizedImagePoint(point: Pick<MouseEvent, "clientX" | "clientY">, box: Pick<DOMRectReadOnly, "left" | "top" | "width" | "height">): INormalizedImagePoint;
