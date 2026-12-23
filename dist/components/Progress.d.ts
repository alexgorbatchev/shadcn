import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
type ProgressTone = "primary" | "success" | "warning" | "destructive" | "muted";
type ProgressProps = ProgressPrimitive.Root.Props & IDensityProps & {
    tone?: ProgressTone;
};
declare function Progress({ density, className, children, value, tone, ...props }: ProgressProps): ReactElement;
type ProgressTrackProps = ProgressPrimitive.Track.Props & IDensityProps;
declare function ProgressTrack({ density, className, ...props }: ProgressTrackProps): ReactElement;
type ProgressIndicatorProps = ProgressPrimitive.Indicator.Props & IDensityProps;
declare function ProgressIndicator({ density, className, ...props }: ProgressIndicatorProps): ReactElement;
type ProgressLabelProps = ProgressPrimitive.Label.Props & IDensityProps;
declare function ProgressLabel({ density, className, ...props }: ProgressLabelProps): ReactElement;
type ProgressValueProps = ProgressPrimitive.Value.Props & IDensityProps;
declare function ProgressValue({ density, className, ...props }: ProgressValueProps): ReactElement;
export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
