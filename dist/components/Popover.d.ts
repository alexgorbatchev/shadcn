import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
declare function Popover<Payload>({ analytics, ...props }: PopoverPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function PopoverTrigger<Payload>({ ...props }: PopoverPrimitive.Trigger.Props<Payload>): ReactElement;
type PopoverContentProps = PopoverPrimitive.Popup.Props & Pick<PopoverPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset"> & IDensityProps & {
    /**
     * `panel` (the default) is a padded panel 18rem wide. `content` takes the size of its content and adds no padding,
     * for content that brings its own, such as a `Calendar`.
     */
    fit?: "panel" | "content";
};
declare function PopoverContent({ density, className, align, alignOffset, side, sideOffset, fit, ...props }: PopoverContentProps): ReactElement;
type PopoverHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function PopoverHeader({ density, className, ...props }: PopoverHeaderProps): ReactElement;
type PopoverTitleProps = PopoverPrimitive.Title.Props & IDensityProps;
declare function PopoverTitle({ density, className, ...props }: PopoverTitleProps): ReactElement;
type PopoverDescriptionProps = PopoverPrimitive.Description.Props & IDensityProps;
declare function PopoverDescription({ density, className, ...props }: PopoverDescriptionProps): ReactElement;
export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
