import { ImageIcon, ScanIcon } from "lucide-react";
import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { cn } from "../../utils/cn.js";
import { ToggleGroup, ToggleGroupItem } from "../ToggleGroup.js";
import { phoneControlClasses } from "./phoneControlClasses.js";
import type { ImageZoom } from "./types.js";

const zoomOptionFocus =
  "min-h-6.5 focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-(length:--focus-line) focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus forced-colors:focus-visible:-outline-offset-2!";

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
export function ImageZoomToggle({
  zoom,
  onZoomChange,
  label = "Zoom",
  size = "sm",
  orientation = "horizontal",
  layout = "content",
  disabled = false,
  className,
  density,
}: IImageZoomToggleProps): ReactElement {
  return (
    <ToggleGroup
      aria-label={label}
      value={zoom === "fit" ? ["fit"] : zoom === 1 ? ["original"] : []}
      // Other zooms, such as 150%, press neither option; pressing the pressed option again keeps it.
      onValueChange={(value) => {
        if (value[0] !== undefined) onZoomChange(value[0] === "original" ? 1 : "fit");
      }}
      variant="outline"
      size={size}
      spacing={0}
      orientation={orientation}
      layout={layout}
      disabled={disabled}
      density={density}
      className={cn(phoneControlClasses, className)}
    >
      <ToggleGroupItem value="fit" className={zoomOptionFocus}>
        <ScanIcon data-icon="inline-start" />
        Fit to screen
      </ToggleGroupItem>
      <ToggleGroupItem value="original" className={zoomOptionFocus}>
        <ImageIcon data-icon="inline-start" />
        Original size
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
