import { type KeyboardEvent, type ReactElement, type ReactNode, type Ref, type SyntheticEvent } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { ImageZoom } from "./types.js";
export interface IImageViewerProps extends IDensityProps {
    src: string;
    alt: string;
    /** CORS mode for the image request. */
    crossOrigin?: "anonymous" | "use-credentials";
    /** Controlled zoom. */
    zoom?: ImageZoom;
    /**
     * Initial zoom when uncontrolled. Defaults to the opening zoom: `fit`, or `fit-width` for an image taller than the
     * viewport, and never narrower than `openingWidth`.
     */
    defaultZoom?: ImageZoom;
    onZoomChange?: (zoom: ImageZoom) => void;
    /**
     * Width in CSS pixels the image had where it was opened from, such as a page thumbnail. Without a controlled or
     * default zoom, the viewer opens no narrower than this.
     */
    openingWidth?: number;
    /**
     * Shows the zoom bar (Fit, Fit width, zoom out, percent, zoom in) in a toolbar row above the image. Place
     * `ImageZoomToggle` yourself instead to put a simpler control in a header.
     */
    showZoomControl?: boolean;
    /**
     * Further controls in the toolbar row after the zoom bar, such as comment actions. Renders the row on its own too.
     * Controls that do not fit wrap onto further rows, so every control stays visible on narrow screens.
     */
    toolbar?: ReactNode;
    /**
     * Content sized and positioned exactly over the rendered image at every zoom level, such as region selections or
     * markers. Position children in percentages, and normalize pointer positions with `getNormalizedImagePoint`.
     */
    overlay?: ReactNode;
    /** The rendered `<img>`, whose bounding box is the rendered image box. */
    imageRef?: Ref<HTMLImageElement>;
    /** The overlay box, rendered only when `overlay` is provided. */
    overlayRef?: Ref<HTMLDivElement>;
    /** The focusable stage that scrolls the image. */
    stageRef?: Ref<HTMLDivElement>;
    /** Accessible name of the stage, followed by the zoom percent. Defaults to `alt`. */
    label?: string;
    /**
     * Runs for keys pressed while the stage has focus, before its own zoom and pan keys; call `preventDefault()` to
     * replace one. Declare the keys it handles in `stageKeyShortcuts`.
     */
    onStageKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
    /** Further `aria-keyshortcuts` of the stage, such as "R". */
    stageKeyShortcuts?: string;
    onLoad?: (event: SyntheticEvent<HTMLImageElement>) => void;
    onError?: (event: SyntheticEvent<HTMLImageElement>) => void;
}
/**
 * Shows one image inside a native scroll viewport that fills its container, framed so its edge shows in both themes.
 * `fit` scales the image down to show all of it; `fit-width` fills the width and scrolls vertically; numeric zooms run
 * up to 400% and keep the viewed center. Drag pans, pinch and Mod+wheel zoom, and the focused stage takes +, −, 0, 1
 * and arrow keys. Touch gestures never reach overlay content unless it handles them itself, such as
 * `ImageRegionSelect` while a region tool is on.
 */
export declare function ImageViewer({ src, alt, crossOrigin, zoom: zoomProp, defaultZoom, onZoomChange, openingWidth, showZoomControl, toolbar, overlay, imageRef, overlayRef, stageRef, label, onStageKeyDown, stageKeyShortcuts, onLoad, onError, density, }: IImageViewerProps): ReactElement;
