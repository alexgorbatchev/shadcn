import { type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IImageSize, ImageZoom } from "./types.js";
export interface IDiagramViewerProps extends IDensityProps {
    /** Rendered SVG markup for the live diagram. */
    svg: string;
    /** Accessible name of both the diagram and the zoom stage (followed by the zoom percent). */
    label: string;
    /** Optional plain-language description attached to the live SVG via `aria-describedby`. */
    description?: string;
    /** Natural size of the diagram; inferred from the SVG's `viewBox` when omitted. */
    naturalSize?: IImageSize;
    /** Controlled zoom. */
    zoom?: ImageZoom;
    /**
     * Initial zoom when uncontrolled. Defaults to the opening zoom: `fit`, or `fit-width` for tall diagrams, and never
     * narrower than `openingWidth`.
     */
    defaultZoom?: ImageZoom;
    onZoomChange?: (zoom: ImageZoom) => void;
    /**
     * Width in CSS pixels the diagram had where it was opened from on the page. Without a controlled or default zoom,
     * the viewer opens no narrower than this so labels stay at least as large as inline under browser zoom.
     */
    openingWidth?: number;
    /** Shows the zoom bar (Fit, Fit width, zoom out, percent, zoom in) in a toolbar row above the diagram. */
    showZoomControl?: boolean;
    /** Further controls in the toolbar row after the zoom bar, such as Comment on diagram. */
    toolbar?: ReactNode;
    /** The focusable stage that scrolls and pans the diagram. */
    stageRef?: Ref<HTMLDivElement>;
    /** Runs for keys pressed while the stage has focus, before its own zoom and pan keys. */
    onStageKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
    /** Further `aria-keyshortcuts` of the stage. */
    stageKeyShortcuts?: string;
}
/**
 * Displays a live vector SVG diagram inside the shared zoom-and-pan stage (`ImageViewport`) with the same zoom bar,
 * keyboard shortcuts (`+`, `-`, `0`, `1`, arrows), drag/pinch/Mod+wheel gestures, and `openingWidth` floor as
 * `ImageViewer`. Keeps diagram labels as live vector text rather than rasterizing into an `<img>`.
 */
export declare function DiagramViewer({ svg, description, ...props }: IDiagramViewerProps): ReactElement;
type DiagramViewerFrameProps = Omit<IDiagramViewerProps, "description"> & {
    surface: ReactNode;
};
/** Shared expanded viewer for diagrams that need their own SVG renderer. */
export declare function DiagramViewerFrame({ svg, surface, label, naturalSize: naturalSizeProp, zoom: zoomProp, defaultZoom, onZoomChange, openingWidth, showZoomControl, toolbar, stageRef, onStageKeyDown, stageKeyShortcuts, density, }: DiagramViewerFrameProps): ReactElement;
export {};
