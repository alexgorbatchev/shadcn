import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "../utils/cn.js";

type ProgressTone = "primary" | "success" | "warning" | "destructive" | "muted";
type ProgressProps = ProgressPrimitive.Root.Props & IDensityProps & { tone?: ProgressTone };

const progressToneClasses: Record<ProgressTone, string> = {
  primary: "[--progress-color:var(--track-primary)]",
  success: "[--progress-color:var(--track-success)]",
  warning: "[--progress-color:var(--track-warning)]",
  destructive: "[--progress-color:var(--track-destructive)]",
  muted: "[--progress-color:var(--track-muted)]",
};

function Progress({ density, className, children, value, tone = "primary", ...props }: ProgressProps): ReactElement {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-density={density}
      data-slot="progress"
      className={(state) =>
        cn(
          "flex flex-wrap gap-3",
          progressToneClasses[tone],
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  );
}

type ProgressTrackProps = ProgressPrimitive.Track.Props & IDensityProps;

function ProgressTrack({ density, className, ...props }: ProgressTrackProps): ReactElement {
  return (
    <ProgressPrimitive.Track
      className={(state) =>
        cn(
          "relative flex h-1 w-full items-center overflow-x-hidden rounded-sm bg-track",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-density={density}
      data-slot="progress-track"
      {...props}
    />
  );
}

type ProgressIndicatorProps = ProgressPrimitive.Indicator.Props & IDensityProps;

function ProgressIndicator({ density, className, ...props }: ProgressIndicatorProps): ReactElement {
  return (
    <ProgressPrimitive.Indicator
      data-density={density}
      data-slot="progress-indicator"
      className={(state) =>
        cn(
          "h-full bg-[var(--progress-color,var(--track-primary))] transition-[width] motion-reduce:transition-none",
          // With no value, a third of the bar crosses the track from start to end and rests past its end; with reduced
          // motion the whole track shows still stripes, which no percentage looks like.
          "data-indeterminate:ms-[100%] data-indeterminate:w-1/3 data-indeterminate:shrink-0 data-indeterminate:animate-in data-indeterminate:slide-in-from-start-[400%] data-indeterminate:repeat-infinite data-indeterminate:duration-1500 data-indeterminate:ease-in-out",
          "motion-reduce:data-indeterminate:ms-0 motion-reduce:data-indeterminate:w-full motion-reduce:data-indeterminate:animate-none motion-reduce:data-indeterminate:bg-transparent motion-reduce:data-indeterminate:bg-[repeating-linear-gradient(90deg,var(--progress-color,var(--track-primary))_0_8px,transparent_8px_16px)]",
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

type ProgressLabelProps = ProgressPrimitive.Label.Props & IDensityProps;

function ProgressLabel({ density, className, ...props }: ProgressLabelProps): ReactElement {
  return (
    <ProgressPrimitive.Label
      className={(state) => cn("text-sm font-medium", typeof className === "function" ? className(state) : className)}
      data-density={density}
      data-slot="progress-label"
      {...props}
    />
  );
}

type ProgressValueProps = ProgressPrimitive.Value.Props & IDensityProps;

function ProgressValue({ density, className, ...props }: ProgressValueProps): ReactElement {
  return (
    <ProgressPrimitive.Value
      className={(state) =>
        cn(
          "ms-auto text-sm text-muted-foreground tabular-nums",
          typeof className === "function" ? className(state) : className,
        )
      }
      data-density={density}
      data-slot="progress-value"
      {...props}
    />
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
