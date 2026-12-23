import { type ReactElement, type Ref } from "react";
export interface IDiagramSurfaceProps {
    /** Rendered SVG markup for the diagram. */
    svg: string;
    /** Accessible name for the live `<svg role="img">`. */
    label: string;
    /** Optional ID of an external visible caption labelling the diagram. */
    labelledBy?: string;
    /** Optional ID of an external element describing the diagram. */
    describedBy?: string;
    /** Plain-language text alternative attached via `aria-describedby` when `describedBy` is not supplied. */
    description?: string;
    /** `inline` fits responsively on the card surface; `fill` scales to the parent zoom stage. */
    fit?: "inline" | "fill";
    /** Receives the mounted live `<svg>` element, for example to measure its rendered width before opening full screen. */
    svgRef?: Ref<SVGSVGElement | null>;
}
/**
 * Mounts a live, theme-matched diagram `<svg>` on the card surface with scoped internal IDs so multiple copies
 * (inline and full screen) coexist safely while keeping `role="img"`, accessible naming, and live vector text.
 */
export declare function DiagramSurface({ svg, label, labelledBy, describedBy, description, fit, svgRef, }: IDiagramSurfaceProps): ReactElement;
