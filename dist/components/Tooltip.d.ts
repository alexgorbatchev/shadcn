import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
declare function TooltipProvider({ delay, ...props }: TooltipPrimitive.Provider.Props): ReactElement;
declare function Tooltip<Payload>({ analytics, ...props }: TooltipPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function TooltipTrigger<Payload>({ ...props }: TooltipPrimitive.Trigger.Props<Payload>): ReactElement;
type TooltipContentProps = TooltipPrimitive.Popup.Props & {
    /** Omit the pointer when a shared anchor spans several controls. */ hideArrow?: boolean;
} & Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "anchor" | "side" | "sideOffset"> & IDensityProps;
declare function TooltipContent({ density, className, hideArrow, side, sideOffset, align, alignOffset, anchor, children, ...props }: TooltipContentProps): ReactElement;
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
