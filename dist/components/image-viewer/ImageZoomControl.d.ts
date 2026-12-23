import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IImageZoomScales, ImageZoom } from "./types.js";
export interface IImageZoomControlProps extends IDensityProps {
    zoom: ImageZoom;
    /** The scale `zoom` resolves to; undefined until the image and its viewport are measured. */
    scale: number | undefined;
    /** The fitted scales, which bound zooming out; undefined until measured. */
    scales: IImageZoomScales | undefined;
    onZoomChange: (zoom: ImageZoom) => void;
    /** Accessible name of the control group. Defaults to "Zoom". */
    label?: string;
}
/**
 * Zoom bar for ImageViewer: Fit and Fit width as pressed-state toggles, then zoom out, the current percent and zoom in.
 * Zoom in steps up to 400% and stops; zoom out steps down to Fit.
 */
export declare function ImageZoomControl({ zoom, scale, scales, onZoomChange, label, density, }: IImageZoomControlProps): ReactElement;
