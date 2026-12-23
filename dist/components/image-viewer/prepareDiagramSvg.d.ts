import type { IImageSize } from "./types.js";
export interface IPrepareDiagramSvgOptions {
    /** Prefix added to every internal SVG ID so inline and expanded copies never collide. */
    idPrefix: string;
    /** Accessible name applied to the live `<svg>` when `labelledBy` is not provided. */
    label?: string;
    /** ID of an external element labelling the `<svg>`. */
    labelledBy?: string;
    /** ID of an element describing the `<svg>`. */
    describedBy?: string;
    /** `inline` keeps responsive width with natural aspect ratio; `fill` stretches cleanly to a zoom stage. */
    fit?: "inline" | "fill";
}
/** Reads a diagram SVG's natural dimensions from its `viewBox`, falling back to explicit numeric `width`/`height`. */
export declare function getDiagramSvgSize(svg: string): IImageSize | undefined;
/**
 * Parses a rendered diagram SVG into a live `SVGSVGElement` safe for mounting in the document: removes `@import`
 * stylesheet rules, scopes every internal ID to `idPrefix`, sets `role="img"` with accessible naming/description,
 * and configures inline or zoom-stage sizing.
 */
export declare function prepareDiagramSvg(svg: string, ownerDocument: Document, options: IPrepareDiagramSvgOptions): SVGSVGElement;
