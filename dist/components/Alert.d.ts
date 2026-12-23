import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const alertVariants: (props?: ({
    variant?: "default" | "destructive" | "success" | "warning" | "info" | null | undefined;
    appearance?: "outline" | "tint" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants> & IDensityProps;
declare function Alert({ density, className, variant, appearance, ...props }: AlertProps): ReactElement;
type AlertTitleProps = ComponentProps<"div"> & IDensityProps;
declare function AlertTitle({ density, className, ...props }: AlertTitleProps): ReactElement;
type AlertDescriptionProps = ComponentProps<"div"> & IDensityProps;
declare function AlertDescription({ density, className, ...props }: AlertDescriptionProps): ReactElement;
type AlertActionProps = ComponentProps<"div"> & IDensityProps;
declare function AlertAction({ density, className, ...props }: AlertActionProps): ReactElement;
type AlertActionsProps = ComponentProps<"div"> & IDensityProps;
/**
 * Actions in a row of their own below the alert's title and description. Place it after them. Use it, rather than the
 * description, for buttons that follow the message: the icon stays centred on the title and the description. Without
 * content it takes up no space.
 */
declare function AlertActions({ density, className, ...props }: AlertActionsProps): ReactElement;
export { Alert, AlertTitle, AlertDescription, AlertAction, AlertActions };
