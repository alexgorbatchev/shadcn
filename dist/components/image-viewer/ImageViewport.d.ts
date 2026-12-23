import { type KeyboardEvent, type ReactElement, type ReactNode, type Ref, type RefObject } from "react";
import type { IImageSize, INormalizedImagePoint, ImageZoom } from "./types.js";
interface IImageViewportProps {
    /** Accessible name of the stage; the current zoom percent is appended, as in "Dashboard screenshot, 150%". */
    label: string;
    zoom: ImageZoom;
    /** Natural size of the image box; the stage stays empty until it is known. */
    naturalSize: IImageSize | undefined;
    /** Viewed center shared with sibling viewports; restored after zoom changes and when a viewport mounts. */
    center: RefObject<INormalizedImagePoint>;
    /** Stage content, positioned over the rendered image box. */
    children: ReactNode;
    /** Replaces the stage, for example with a load failure message. */
    fallback?: ReactNode;
    viewportRef?: Ref<HTMLDivElement>;
    onViewportScroll?: (viewport: HTMLDivElement) => void;
    /** Enables zooming by stage keys, Mod+wheel and pinch. */
    onZoomChange?: (zoom: ImageZoom) => void;
    /**
     * Runs before the stage keys while the stage itself has focus; call `preventDefault()` to replace a stage key, such
     * as arrows that move a placed region instead of panning.
     */
    onStageKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
    /** Further `aria-keyshortcuts` the stage handles through `onStageKeyDown`, such as "R". */
    stageKeyShortcuts?: string;
    /** Allows vertical touch scrolling of an enclosing list while fitted (nothing to pan). */
    allowVerticalScroll?: boolean;
}
/**
 * Native scroll viewport that centers an image box. Fit zoom never scrolls; larger zooms scroll on any axis where the
 * image is larger than the viewport. Auto margins center a smaller box without clipping a larger one's start edge.
 *
 * The stage owns its gestures, so a touch never scrolls the page or zooms the browser: a drag with one pointer pans,
 * two fingers pinch-zoom, Mod+wheel (and a trackpad pinch) zooms around the pointer, and while the stage has focus
 * + or = zooms in, − zooms out, 0 fits, 1 shows 100% and arrows pan while the image is larger than the stage. Overlay
 * content that handles a pointer itself, such as a region tool, calls `preventDefault()` on its `pointerdown`, which
 * keeps that pointer from panning while a second finger still pinches.
 */
export declare function ImageViewport({ label, zoom, naturalSize, center, children, fallback, viewportRef, onViewportScroll, onZoomChange, onStageKeyDown, stageKeyShortcuts, allowVerticalScroll, }: IImageViewportProps): ReactElement;
export {};
