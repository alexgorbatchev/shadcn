import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog";
declare function Sheet<Payload>({ analytics, ...props }: SheetPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function SheetTrigger<Payload>({ ...props }: SheetPrimitive.Trigger.Props<Payload>): ReactElement;
declare function SheetClose({ ...props }: SheetPrimitive.Close.Props): ReactElement;
type SheetContentProps = SheetPrimitive.Popup.Props & {
    side?: "top" | "right" | "bottom" | "left";
    showCloseButton?: boolean;
    /**
     * Width of a left or right sheet; numbers are pixels. The sheet never grows past the viewport, so
     * narrow screens still get a full-width panel. Without it the sheet takes three quarters of the
     * viewport, at most 24rem. Top and bottom sheets always span the viewport.
     */
    width?: number | string;
} & IDensityProps;
declare function SheetContent({ density, className, children, side, showCloseButton, width, style, ref, ...props }: SheetContentProps): ReactElement;
type SheetHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function SheetHeader({ density, className, ...props }: SheetHeaderProps): ReactElement;
type SheetFooterProps = ComponentProps<"div"> & IDensityProps;
declare function SheetFooter({ density, className, ...props }: SheetFooterProps): ReactElement;
type SheetTitleProps = SheetPrimitive.Title.Props & IDensityProps;
declare function SheetTitle({ density, className, ...props }: SheetTitleProps): ReactElement;
type SheetDescriptionProps = SheetPrimitive.Description.Props & IDensityProps;
declare function SheetDescription({ density, className, ...props }: SheetDescriptionProps): ReactElement;
export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription };
