import { useControlled } from "@base-ui/utils/useControlled";
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from "react";
import type { IDensityProps } from "../../density/types.js";
import { Button } from "../Button.js";
import { DiagramSurface } from "./DiagramSurface.js";
import { ImageViewport } from "./ImageViewport.js";
import { ImageZoomControl } from "./ImageZoomControl.js";
import { useElementSize } from "./hooks/useElementSize.js";
import { getImageZoomScales, getOpeningImageZoom, resolveImageZoomScale } from "./imageZoom.js";
import { getDiagramSvgSize } from "./prepareDiagramSvg.js";
import type { IImageSize, INormalizedImagePoint, ImageZoom } from "./types.js";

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
export function DiagramViewer({ svg, description, ...props }: IDiagramViewerProps): ReactElement {
  return (
    <DiagramViewerFrame
      svg={svg}
      {...props}
      surface={<DiagramSurface svg={svg} label={props.label} description={description} fit="fill" />}
    />
  );
}

type DiagramViewerFrameProps = Omit<IDiagramViewerProps, "description"> & { surface: ReactNode };

/** Shared expanded viewer for diagrams that need their own SVG renderer. */
export function DiagramViewerFrame({
  svg,
  surface,
  label,
  naturalSize: naturalSizeProp,
  zoom: zoomProp,
  defaultZoom,
  onZoomChange,
  openingWidth,
  showZoomControl = false,
  toolbar,
  stageRef,
  onStageKeyDown,
  stageKeyShortcuts,
  density,
}: DiagramViewerFrameProps): ReactElement {
  const [zoom, setZoomState] = useControlled<ImageZoom | undefined>({
    controlled: zoomProp,
    default: defaultZoom,
    name: "DiagramViewer",
    state: "zoom",
  });
  const center = useRef<INormalizedImagePoint>({ x: 0.5, y: 0.5 });
  const viewportRef = useRef<HTMLDivElement>(null);
  const toolbarContainerRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const mergedStageRef = useMergedRefs(viewportRef, stageRef);
  const viewportSize = useElementSize(viewportRef);
  const parsedSize = useMemo(() => getDiagramSvgSize(svg), [svg]);
  const naturalSize = naturalSizeProp ?? parsedSize;
  const [openingZoom, setOpeningZoom] = useState<ImageZoom>();
  const [toolbarOverflow, setToolbarOverflow] = useState({ left: false, right: false });
  const scales = naturalSize && viewportSize ? getImageZoomScales(naturalSize, viewportSize) : undefined;
  const hasToolbar = showZoomControl || toolbar !== undefined;

  const updateToolbarOverflow = useCallback((): void => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el) {
      setToolbarOverflow((current) => (current.left || current.right ? { left: false, right: false } : current));
      return;
    }
    const availableWidth = outer?.clientWidth ?? el.clientWidth;
    const hasOverflow = el.scrollWidth > availableWidth + 1;
    const left = hasOverflow && el.scrollLeft > 1;
    const right = hasOverflow && el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setToolbarOverflow((current) => (current.left === left && current.right === right ? current : { left, right }));
  }, []);

  useIsoLayoutEffect(() => {
    const el = toolbarRef.current;
    const outer = toolbarContainerRef.current;
    if (!el) return undefined;
    updateToolbarOverflow();
    const observer = new ResizeObserver(updateToolbarOverflow);
    observer.observe(el);
    if (outer) observer.observe(outer);
    return () => observer.disconnect();
  }, [hasToolbar, updateToolbarOverflow]);

  const scrollToolbar = (delta: number): void => {
    toolbarRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const toolbarMaskImage =
    toolbarOverflow.left && toolbarOverflow.right
      ? "linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent)"
      : toolbarOverflow.left
        ? "linear-gradient(to right, transparent, black 24px)"
        : toolbarOverflow.right
          ? "linear-gradient(to right, black calc(100% - 24px), transparent)"
          : undefined;

  useIsoLayoutEffect(() => {
    if (zoom !== undefined || openingZoom !== undefined || !naturalSize || !viewportSize) return;
    const opening = getOpeningImageZoom(naturalSize, viewportSize, openingWidth);
    const stageHeight =
      naturalSize.height * resolveImageZoomScale(opening, getImageZoomScales(naturalSize, viewportSize));
    if (stageHeight > viewportSize.height) center.current = { x: 0.5, y: viewportSize.height / 2 / stageHeight };
    setOpeningZoom(opening);
  }, [naturalSize, openingWidth, openingZoom, viewportSize, zoom]);

  const shownZoom: ImageZoom = zoom ?? openingZoom ?? "fit";
  const scale = scales ? resolveImageZoomScale(shownZoom, scales) : undefined;

  function setZoom(next: ImageZoom): void {
    setZoomState(next);
    setOpeningZoom(next);
    onZoomChange?.(next);
  }

  return (
    <div
      data-slot="diagram-viewer"
      data-scroll="none"
      data-density={density}
      data-zoom={shownZoom}
      className="flex size-full min-h-0 min-w-0 flex-1 flex-col gap-2"
    >
      {hasToolbar && (
        <div ref={toolbarContainerRef} className="flex min-w-0 shrink-0 items-center gap-2">
          {toolbarOverflow.left && (
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              hitArea="large"
              density={density}
              aria-label="Scroll toolbar left"
              className="shrink-0"
              onClick={() => scrollToolbar(-120)}
            >
              <ChevronLeftIcon />
            </Button>
          )}
          <div
            ref={toolbarRef}
            data-slot="diagram-viewer-toolbar"
            onScroll={updateToolbarOverflow}
            style={toolbarMaskImage ? { maskImage: toolbarMaskImage, WebkitMaskImage: toolbarMaskImage } : undefined}
            className="flex min-w-0 flex-1 flex-wrap items-center gap-2 *:shrink-0 [@media(max-height:280px)]:flex-nowrap [@media(max-height:280px)]:overflow-x-auto [@media(max-height:280px)]:[scrollbar-width:none] [@media(max-height:280px)]:[&::-webkit-scrollbar]:hidden"
          >
            {showZoomControl && (
              <ImageZoomControl
                zoom={shownZoom}
                scale={scale}
                scales={scales}
                onZoomChange={setZoom}
                density={density}
              />
            )}
            {toolbar}
          </div>
          {toolbarOverflow.right && (
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              hitArea="large"
              density={density}
              aria-label="Scroll toolbar right"
              className="shrink-0"
              onClick={() => scrollToolbar(120)}
            >
              <ChevronRightIcon />
            </Button>
          )}
        </div>
      )}
      <ImageViewport
        label={label}
        zoom={shownZoom}
        naturalSize={naturalSize}
        center={center}
        viewportRef={mergedStageRef}
        onZoomChange={setZoom}
        onStageKeyDown={onStageKeyDown}
        stageKeyShortcuts={stageKeyShortcuts}
      >
        <div data-slot="diagram-viewer-frame" className="size-full bg-card">
          {surface}
        </div>
      </ImageViewport>
    </div>
  );
}
