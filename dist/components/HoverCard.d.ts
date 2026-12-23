import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";
declare function HoverCard<Payload>({ analytics, ...props }: PreviewCardPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function HoverCardTrigger<Payload>({ ...props }: PreviewCardPrimitive.Trigger.Props<Payload>): ReactElement;
type HoverCardContentProps = PreviewCardPrimitive.Popup.Props & Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & IDensityProps;
declare function HoverCardContent({ density, className, side, sideOffset, align, alignOffset, ...props }: HoverCardContentProps): ReactElement;
export { HoverCard, HoverCardTrigger, HoverCardContent };
