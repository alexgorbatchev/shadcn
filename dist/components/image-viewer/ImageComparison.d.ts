import { type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IImageComparisonSource, IImageDiff, IImageDiffRegion, ImageComparisonMode, ImageComparisonOrientation, ImageComparisonSide, ImageZoom } from "./types.js";
export interface IImageComparisonProps extends IDensityProps {
    before: IImageComparisonSource;
    after: IImageComparisonSource;
    /** Defaults to "Before". */
    beforeLabel?: string;
    /** Defaults to "After". */
    afterLabel?: string;
    /** Controlled presentation mode. */
    mode?: ImageComparisonMode;
    /** Initial mode when uncontrolled. Defaults to `toggle`. */
    defaultMode?: ImageComparisonMode;
    onModeChange?: (mode: ImageComparisonMode) => void;
    /** Controlled image shown in `toggle` mode. */
    side?: ImageComparisonSide;
    /** Initial image shown in `toggle` mode when uncontrolled. Defaults to `after`. */
    defaultSide?: ImageComparisonSide;
    onSideChange?: (side: ImageComparisonSide) => void;
    /** Controlled side-by-side arrangement. Omit to choose from the stage shape (vertical when taller than wide). */
    orientation?: ImageComparisonOrientation;
    /** Initial side-by-side arrangement when uncontrolled. Omit to choose automatically from the stage shape. */
    defaultOrientation?: ImageComparisonOrientation;
    onOrientationChange?: (orientation: ImageComparisonOrientation) => void;
    /** Controlled zoom shared by every mode. */
    zoom?: ImageZoom;
    /** Initial zoom when uncontrolled. Defaults to `fit`. */
    defaultZoom?: ImageZoom;
    onZoomChange?: (zoom: ImageZoom) => void;
    /** Controlled difference highlighting. */
    showDifferences?: boolean;
    /** Initial difference highlighting when uncontrolled. Defaults to false. */
    defaultShowDifferences?: boolean;
    onShowDifferencesChange?: (showDifferences: boolean) => void;
    /** Shows the comparison controls. Defaults to true. */
    showToolbar?: boolean;
    /** Uses the incremental zoom control (Fit, Fit width, −, %, +) instead of the two-way Fit/Original toggle. */
    showZoomControl?: boolean;
    /** Further controls in the toolbar row after the comparison controls, such as comment actions. */
    toolbar?: ReactNode;
    /** Content positioned over the before image (before pane in side-by-side, stage in toggle and swipe). */
    beforeOverlay?: ReactNode;
    /** Content positioned over the after image (after pane in side-by-side, stage in toggle and swipe). */
    afterOverlay?: ReactNode;
    /** Content positioned above the single stage in toggle and swipe modes, such as an active region tool. */
    stageOverlay?: ReactNode;
    /** Renders a Comment button on each highlighted changed region and calls this when activated. */
    onCommentDifference?: (region: IImageDiffRegion, index: number, diff: IImageDiff) => void;
    /** Receives swipe divider position updates (0–100, percent showing the before image). */
    onSwipePositionChange?: (position: number) => void;
    /** Runs before the stage keys while a comparison viewport has focus; call `preventDefault()` to replace a key. */
    onStageKeyDown?: (event: KeyboardEvent<HTMLDivElement>, side: ImageComparisonSide) => void;
    /** Further `aria-keyshortcuts` handled through `onStageKeyDown`, such as "R Enter". */
    stageKeyShortcuts?: string;
    /** Accessible name of the comparison. Defaults to "Image comparison". */
    label?: string;
}
/**
 * Compares before and after images by toggling, swiping a divider, or showing them side by side. Every mode starts
 * fitted to the available space and offers original size with scrolling. A differently sized before image is drawn
 * inside the after image's box. Highlighting differences compares pixels on first use, caches the result per pair, and
 * steps through changed regions with buttons or N / Shift+N.
 */
export declare function ImageComparison({ before, after, beforeLabel, afterLabel, mode: modeProp, defaultMode, onModeChange, side: sideProp, defaultSide, onSideChange, orientation: orientationProp, defaultOrientation, onOrientationChange, zoom: zoomProp, defaultZoom, onZoomChange, showDifferences: showDifferencesProp, defaultShowDifferences, onShowDifferencesChange, showToolbar, showZoomControl, toolbar, beforeOverlay, afterOverlay, stageOverlay, onCommentDifference, onSwipePositionChange, onStageKeyDown, stageKeyShortcuts, label, density, }: IImageComparisonProps): ReactElement;
