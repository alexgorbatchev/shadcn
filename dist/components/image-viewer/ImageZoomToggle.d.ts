import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { ImageZoom } from "./types.js";
export interface IImageZoomToggleProps extends IDensityProps {
    zoom: ImageZoom;
    onZoomChange: (zoom: ImageZoom) => void;
    /** Accessible name of the control group. Defaults to "Zoom". */
    label?: string;
    size?: "sm" | "default" | "lg";
    orientation?: "horizontal" | "vertical";
    /** `fill` stretches the options across the parent width. */
    layout?: "content" | "fill";
    disabled?: boolean;
    className?: string;
}
/**
 * Two-state zoom selection for ImageViewer and ImageComparison: Fit to screen or Original size (100%). Each option is a pressed-state toggle with a constant visible
 * name, so assistive technology announces the active zoom without relabelling a single button.
 */
export declare function ImageZoomToggle({ zoom, onZoomChange, label, size, orientation, layout, disabled, className, density, }: IImageZoomToggleProps): ReactElement;
