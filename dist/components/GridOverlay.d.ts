import { type ComponentProps, type ReactElement } from "react";
type GridOverlayProps = ComponentProps<"div"> & {
    /** Number of equal columns drawn across the viewport. */
    columns?: number;
};
/**
 * Numbered columns drawn over the whole viewport, to align an interface to. It has 16px margins and 8px gutters, takes
 * no pointer input, and is hidden from assistive technology. Render it only while the grid is wanted.
 */
declare function GridOverlay({ columns, className, style, ref, ...props }: GridOverlayProps): ReactElement;
export { GridOverlay };
export type { GridOverlayProps };
