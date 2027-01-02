import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
declare function Dialog<Payload>({ analytics, ...props }: DialogPrimitive.Root.Props<Payload> & IAnalyticsProps): ReactElement;
declare function DialogTrigger<Payload>({ ...props }: DialogPrimitive.Trigger.Props<Payload>): ReactElement;
declare function DialogPortal({ container, ref, children, ...props }: DialogPrimitive.Portal.Props): ReactElement;
declare function DialogClose({ ...props }: DialogPrimitive.Close.Props): ReactElement;
type DialogOverlayProps = DialogPrimitive.Backdrop.Props & IDensityProps;
declare function DialogOverlay({ density, className, ...props }: DialogOverlayProps): ReactElement;
type DialogContentProps = DialogPrimitive.Popup.Props & {
    showCloseButton?: boolean;
    size?: "default" | "wide" | "narrow" | "fullscreen";
} & IDensityProps;
declare function DialogContent({ density, className, children, showCloseButton, size, ref, ...props }: DialogContentProps): ReactElement;
type DialogHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function DialogHeader({ density, className, ...props }: DialogHeaderProps): ReactElement;
type DialogFooterProps = ComponentProps<"div"> & {
    showCloseButton?: boolean;
} & IDensityProps;
declare function DialogFooter({ density, className, showCloseButton, children, ...props }: DialogFooterProps): ReactElement;
type DialogTitleProps = DialogPrimitive.Title.Props & IDensityProps;
declare function DialogTitle({ density, className, ...props }: DialogTitleProps): ReactElement;
type DialogDescriptionProps = DialogPrimitive.Description.Props & IDensityProps;
declare function DialogDescription({ density, className, ...props }: DialogDescriptionProps): ReactElement;
export { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, };
