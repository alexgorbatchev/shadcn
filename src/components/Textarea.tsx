import type { IAnalyticsProps } from "../analytics/types.js";
import { useAnalyticsInput } from "../hooks/useAnalyticsInput.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cn } from "../utils/cn.js";

interface ITextareaOwnProps {
  /** Grow with the content up to 18rem, then scroll, so controls after a long text stay in view. */
  bounded?: boolean;
  /**
   * How tall the field starts: `default` leaves room for a few lines; `line` starts one line tall, as tall as an
   * input, and grows as text is typed, for short answers that may run long, such as a note.
   */
  startHeight?: "default" | "line";
}
type TextareaProps = IAnalyticsProps & ComponentProps<"textarea"> & IDensityProps & ITextareaOwnProps;

function Textarea({
  analytics,
  density,
  bounded = false,
  startHeight = "default",
  className,
  ...props
}: TextareaProps): ReactElement {
  const analyticsInput = useAnalyticsInput("Textarea", analytics, props);

  return (
    <textarea
      data-density={density}
      data-slot="textarea"
      data-start-height={startHeight}
      rows={startHeight === "line" ? 1 : undefined}
      className={cn(
        "flex field-sizing-content w-full rounded-sm border border-input bg-field px-control-x text-base transition-colors outline-none placeholder:text-faint-foreground focus-visible:not-aria-invalid:border-focus focus-visible:not-aria-invalid:ring-(length:--focus-extra) focus-visible:ring-focus disabled:cursor-not-allowed disabled:resize-none disabled:border-dashed disabled:border-muted-foreground disabled:bg-transparent disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:focus-visible:not-data-[slot=input-group-control]:field-error-focus [&[readonly]]:resize-none [&[readonly]:not(:disabled)]:not-focus-visible:not-aria-invalid:border-border [&[readonly]:not(:disabled)]:bg-muted",
        // One line: padding that adds up to the control height around a line of normal height.
        startHeight === "line"
          ? "min-h-control resize-none py-[max(0px,calc((var(--ag-control-h)-1lh)/2-1px))]"
          : "min-h-16 py-2",
        bounded && "max-h-72 overflow-y-auto",
        className,
      )}
      {...props}
      {...analyticsInput}
    />
  );
}

export { Textarea };
