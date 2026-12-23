import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Meter as MeterPrimitive } from "@base-ui/react/meter";
interface IMeterProps extends MeterPrimitive.Root.Props, IDensityProps {
    tone?: "default" | "destructive";
}
declare function Meter({ density, className, tone, ...props }: IMeterProps): ReactElement;
declare function MeterLabel({ density, className, ...props }: MeterPrimitive.Label.Props & IDensityProps): ReactElement;
declare function MeterValue({ density, className, ...props }: MeterPrimitive.Value.Props & IDensityProps): ReactElement;
declare function MeterTrack({ density, className, ...props }: MeterPrimitive.Track.Props & IDensityProps): ReactElement;
declare function MeterIndicator({ density, className, ...props }: MeterPrimitive.Indicator.Props & IDensityProps): ReactElement;
export { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator };
