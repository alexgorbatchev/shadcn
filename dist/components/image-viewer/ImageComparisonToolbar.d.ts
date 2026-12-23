import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IImageSize, IImageZoomScales, ImageComparisonMode, ImageComparisonOrientation, ImageComparisonSide, ImageDifferenceState, ImageZoom } from "./types.js";
interface IImageComparisonToolbarProps extends IDensityProps {
    mode: ImageComparisonMode;
    onModeChange: (mode: ImageComparisonMode) => void;
    side: ImageComparisonSide;
    onSideChange: (side: ImageComparisonSide) => void;
    orientation: ImageComparisonOrientation;
    onOrientationChange: (orientation: ImageComparisonOrientation) => void;
    zoom: ImageZoom;
    onZoomChange: (zoom: ImageZoom) => void;
    showZoomControl?: boolean;
    zoomScale?: number;
    zoomScales?: IImageZoomScales;
    showDifferences: boolean;
    onShowDifferencesChange: (showDifferences: boolean) => void;
    differences: ImageDifferenceState;
    activeRegionIndex: number;
    onStepChange: (delta: -1 | 1) => void;
    onCommentActiveDifference?: () => void;
    onPeekChange: (isPeeking: boolean) => void;
    beforeLabel: string;
    afterLabel: string;
    beforeSize?: IImageSize;
    afterSize?: IImageSize;
    toolbar?: ReactNode;
}
/** Comparison controls in a single horizontal wrapping toolbar row above the stage so images get the full width. */
export declare function ImageComparisonToolbar({ mode, onModeChange, side, onSideChange, orientation, onOrientationChange, zoom, onZoomChange, showZoomControl, zoomScale, zoomScales, showDifferences, onShowDifferencesChange, differences, activeRegionIndex, onStepChange, onCommentActiveDifference, onPeekChange, beforeLabel, afterLabel, beforeSize, afterSize, toolbar, density, }: IImageComparisonToolbarProps): ReactElement;
export {};
