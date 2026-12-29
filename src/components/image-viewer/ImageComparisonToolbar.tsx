import {
  ArrowLeftRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Columns2Icon,
  EyeIcon,
  MessageSquarePlusIcon,
  PanelLeftIcon,
  PanelRightIcon,
  Rows2Icon,
  SeparatorVerticalIcon,
  SquareSplitHorizontalIcon,
} from "lucide-react";
import { useId, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { Button } from "../Button.js";
import { Label } from "../Label.js";
import { Switch } from "../Switch.js";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup.js";
import { ImageZoomControl } from "./ImageZoomControl.js";
import { ImageZoomToggle } from "./ImageZoomToggle.js";
import type {
  IImageSize,
  IImageZoomScales,
  ImageComparisonMode,
  ImageComparisonOrientation,
  ImageComparisonSide,
  ImageDifferenceState,
  ImageZoom,
} from "./types.js";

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

interface IToolbarSectionProps {
  title: string;
  titleId: string;
  children: ReactNode;
}

function ToolbarSection({ title, titleId, children }: IToolbarSectionProps): ReactElement {
  return (
    <div data-slot="image-comparison-toolbar-section" className="flex max-w-full grow items-center @md:grow-0">
      {/* The options name themselves; keeping group titles screen-reader-only lets the bar fit in one row. */}
      <span id={titleId} className="sr-only">
        {title}
      </span>
      {children}
    </div>
  );
}

function toMode(value: string | undefined): ImageComparisonMode {
  return value === "swipe" || value === "side-by-side" ? value : "toggle";
}

function isPeekKey(event: KeyboardEvent<HTMLButtonElement>): boolean {
  return event.key === " " || event.key === "Enter";
}

function describeDifferences(differences: ImageDifferenceState, showDifferences: boolean): string {
  if (differences.status === "unavailable") return differences.reason;
  if (!showDifferences) return "";
  if (differences.status !== "ready") return "Comparing pixels…";
  const count = differences.diff.regions.length;
  if (count === 0) return "No visible differences";
  return `${count} changed ${count === 1 ? "region" : "regions"}`;
}

function formatSize(size: IImageSize): string {
  return `${size.width} × ${size.height}`;
}

// Touch density pads controls too widely for a segmented control to fit a phone's line, so every control with an icon and
// a label is padded less there, and all of them keep one gap between the two.
const tightControlClasses =
  "in-data-[density=touch]:@max-md:[--ag-control-gap:6px] in-data-[density=touch]:@max-md:[--ag-control-x:10px]";
// On a phone a segmented control fills its line, sharing the extra width so its longest option still fits.
const segmentClasses = cn("w-full *:grow @md:w-fit @md:*:grow-0", tightControlClasses);
// Drop icons first, then wrap large labels within equally tall segments on the narrowest stages.
const iconSegmentClasses = cn(
  segmentClasses,
  "@max-[18rem]:*:[--ag-control-x:6px]! @max-[20.25rem]:*:ps-control-x! @max-[20.25rem]:[&_[data-icon]]:hidden",
  "@max-[18rem]:*:h-auto @max-[18rem]:*:min-h-[max(1.625rem,var(--spacing-control-sm))] @max-[18rem]:*:min-w-min @max-[18rem]:*:shrink @max-[18rem]:*:self-stretch @max-[18rem]:*:py-1 @max-[18rem]:*:text-balance @max-[18rem]:*:whitespace-normal",
);
// A small button's own gap is narrower than a segment's; the controls stand side by side, so they share the wider one.
const buttonClasses = cn("grow gap-control-gap @md:grow-0", tightControlClasses);

/** Comparison controls above the stage, so images get the full width: one line when wide, two below that. */
export function ImageComparisonToolbar({
  mode,
  onModeChange,
  side,
  onSideChange,
  orientation,
  onOrientationChange,
  zoom,
  onZoomChange,
  showZoomControl = false,
  zoomScale,
  zoomScales,
  showDifferences,
  onShowDifferencesChange,
  differences,
  activeRegionIndex,
  onStepChange,
  onCommentActiveDifference,
  onPeekChange,
  beforeLabel,
  afterLabel,
  beforeSize,
  afterSize,
  toolbar,
  density,
}: IImageComparisonToolbarProps): ReactElement {
  const id = useId();
  const isUnavailable = differences.status === "unavailable";
  const regionCount = showDifferences && differences.status === "ready" ? differences.diff.regions.length : 0;
  const hasStepper = regionCount > 0;
  const releasePeek = (): void => onPeekChange(false);
  const statusText = describeDifferences(differences, showDifferences);
  const sizeMismatch =
    beforeSize && afterSize && (beforeSize.width !== afterSize.width || beforeSize.height !== afterSize.height)
      ? `Sizes differ: ${beforeLabel} ${formatSize(beforeSize)}, ${afterLabel} ${formatSize(afterSize)}. ` +
        `${beforeLabel} is fitted inside the ${afterLabel} image box.`
      : undefined;

  const otherLabel = side === "before" ? afterLabel : beforeLabel;
  const holdTarget = otherLabel === "Before" || otherLabel === "After" ? otherLabel.toLowerCase() : otherLabel;
  const holdLabel = `Hold to show ${holdTarget}`;

  return (
    <div
      role="group"
      aria-label="Comparison controls"
      data-slot="image-comparison-toolbar"
      data-density={density}
      className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b border-border p-2"
    >
      {/* What is shown, then how it is drawn: two full lines that join on a wide stage. On a phone every group takes a
          line of its own, so all of them share both edges. */}
      <div
        data-slot="image-comparison-toolbar-view"
        className="flex min-w-0 basis-full flex-col gap-2 @md:flex-row @md:flex-wrap @md:items-center @md:justify-between @5xl:basis-auto @5xl:justify-start"
      >
        <ToolbarSection title="Mode" titleId={`${id}-mode`}>
          <ToggleGroup
            aria-labelledby={`${id}-mode`}
            required
            value={[mode]}
            onValueChange={(value) => onModeChange(toMode(value[0]))}
            variant="outline"
            size="sm"
            spacing={0}
            density={density}
            className={iconSegmentClasses}
          >
            <ToggleGroupItem value="toggle">
              <ArrowLeftRightIcon data-icon="inline-start" />
              Toggle
            </ToggleGroupItem>
            <ToggleGroupItem value="swipe">
              <SeparatorVerticalIcon data-icon="inline-start" />
              Swipe
            </ToggleGroupItem>
            <ToggleGroupItem value="side-by-side">
              <SquareSplitHorizontalIcon data-icon="inline-start" />
              Side by side
            </ToggleGroupItem>
          </ToggleGroup>
        </ToolbarSection>
        {mode === "toggle" && (
          // The button takes a line of its own when it does not fit beside the group, so neither covers the other.
          <div className="flex flex-wrap items-center gap-2">
            <ToolbarSection title="Shown image" titleId={`${id}-side`}>
              <ToggleGroup
                aria-labelledby={`${id}-side`}
                aria-keyshortcuts="B A"
                required
                value={[side]}
                onValueChange={(value) => onSideChange(value[0] === "before" ? "before" : "after")}
                variant="outline"
                size="sm"
                spacing={0}
                density={density}
                className={segmentClasses}
              >
                <ToggleGroupItem value="before">
                  <PanelLeftIcon data-icon="inline-start" />
                  {beforeLabel}
                </ToggleGroupItem>
                <ToggleGroupItem value="after">
                  <PanelRightIcon data-icon="inline-start" />
                  {afterLabel}
                </ToggleGroupItem>
              </ToggleGroup>
            </ToolbarSection>
            <Button
              variant="outline"
              size="sm"
              density={density}
              className={cn("touch-none", buttonClasses)}
              aria-label={holdLabel}
              title={holdLabel}
              onPointerDown={(event) => {
                if (event.button === 0) onPeekChange(true);
              }}
              onPointerUp={releasePeek}
              onPointerLeave={releasePeek}
              onPointerCancel={releasePeek}
              onKeyDown={(event) => {
                if (isPeekKey(event)) onPeekChange(true);
              }}
              onKeyUp={(event) => {
                if (isPeekKey(event)) releasePeek();
              }}
              onBlur={releasePeek}
              onContextMenu={(event) => event.preventDefault()}
            >
              <EyeIcon data-icon="inline-start" />
              {holdLabel}
            </Button>
          </div>
        )}
        {mode === "side-by-side" && (
          <ToolbarSection title="Orientation" titleId={`${id}-orientation`}>
            <ToggleGroup
              aria-labelledby={`${id}-orientation`}
              required
              value={[orientation]}
              onValueChange={(value) => onOrientationChange(value[0] === "vertical" ? "vertical" : "horizontal")}
              variant="outline"
              size="sm"
              spacing={0}
              density={density}
              className={segmentClasses}
            >
              <ToggleGroupItem value="horizontal">
                <Columns2Icon data-icon="inline-start" />
                Horizontal
              </ToggleGroupItem>
              <ToggleGroupItem value="vertical">
                <Rows2Icon data-icon="inline-start" />
                Vertical
              </ToggleGroupItem>
            </ToggleGroup>
          </ToolbarSection>
        )}
        {toolbar && (
          <div data-slot="image-comparison-toolbar-extra" className="flex min-w-0 flex-wrap items-center gap-2">
            {toolbar}
          </div>
        )}
      </div>
      <div
        data-slot="image-comparison-toolbar-display"
        className="flex min-w-0 grow basis-full flex-col gap-x-4 gap-y-2 @md:flex-row @md:flex-wrap @md:items-center @md:justify-between @5xl:basis-auto"
      >
        <ToolbarSection title="Zoom" titleId={`${id}-zoom`}>
          {showZoomControl ? (
            <ImageZoomControl
              zoom={zoom}
              scale={zoomScale}
              scales={zoomScales}
              onZoomChange={onZoomChange}
              density={density}
            />
          ) : (
            <ImageZoomToggle zoom={zoom} onZoomChange={onZoomChange} density={density} className={iconSegmentClasses} />
          )}
        </ToolbarSection>
        <div className="flex min-w-0 flex-col gap-x-4 gap-y-2 @md:flex-row @md:flex-wrap @md:items-center">
          <div className="flex min-w-0 items-start gap-2">
            <Switch
              id={`${id}-differences`}
              aria-labelledby={`${id}-differences-label`}
              aria-describedby={`${id}-differences-status`}
              checked={showDifferences && !isUnavailable}
              disabled={isUnavailable}
              onCheckedChange={onShowDifferencesChange}
            />
            {/* The status drops under the label, not under the switch, when both do not fit on one line. */}
            <div className="flex min-w-0 flex-wrap items-center gap-x-2">
              <div className="group flex h-(--ag-switch-h) items-center" data-disabled={isUnavailable}>
                <Label
                  id={`${id}-differences-label`}
                  htmlFor={`${id}-differences`}
                  className="cursor-pointer whitespace-nowrap"
                >
                  Highlight differences
                </Label>
              </div>
              <p
                id={`${id}-differences-status`}
                role="status"
                className={hasStepper || !statusText ? "sr-only" : "min-w-0 text-xs text-muted-foreground"}
              >
                {statusText}
              </p>
            </div>
          </div>
          {hasStepper && (
            <div
              role="group"
              aria-label="Changed regions"
              data-slot="image-comparison-stepper"
              className="flex min-w-0 flex-wrap items-center gap-2"
            >
              <span
                data-slot="image-comparison-legend"
                className="flex items-center gap-1.5 text-xs whitespace-nowrap text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mx-[3px] size-2.5 shrink-0 rounded-xs bg-warning/10 ring-1 ring-background outline-2 outline-offset-1 outline-warning"
                />
                {/* On a wide stage this text would push the bar onto a second line, and the count beside it says the same. */}
                <span className="hidden @md:inline @5xl:hidden @7xl:inline">Changed region</span>
                <span aria-hidden="true" className="hidden @md:inline @5xl:hidden @7xl:inline">
                  ·
                </span>
              </span>
              <span
                data-slot="image-comparison-change-count"
                className="me-auto text-xs whitespace-nowrap text-muted-foreground tabular-nums"
              >
                Change {activeRegionIndex + 1} of {regionCount}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon-sm"
                  density={density}
                  aria-label="Previous change"
                  aria-keyshortcuts="Shift+N"
                  onClick={() => onStepChange(-1)}
                >
                  <ChevronLeftIcon className="rtl:rotate-180" />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  density={density}
                  aria-label="Next change"
                  aria-keyshortcuts="N"
                  onClick={() => onStepChange(1)}
                >
                  <ChevronRightIcon className="rtl:rotate-180" />
                </Button>
              </div>
              {onCommentActiveDifference && (
                <Button
                  variant="outline"
                  className={buttonClasses}
                  size="sm"
                  density={density}
                  aria-label={`Comment on change ${activeRegionIndex + 1} of ${regionCount}`}
                  onClick={onCommentActiveDifference}
                >
                  <MessageSquarePlusIcon data-icon="inline-start" />
                  Comment on change
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      {sizeMismatch && (
        <p data-slot="image-comparison-size-mismatch" className="basis-full text-xs text-muted-foreground">
          {sizeMismatch}
        </p>
      )}
    </div>
  );
}
