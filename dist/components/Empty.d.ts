import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
type EmptyProps = ComponentProps<"div"> & IDensityProps;
declare function Empty({ density, className, ...props }: EmptyProps): ReactElement;
type EmptyHeaderProps = ComponentProps<"div"> & IDensityProps;
declare function EmptyHeader({ density, className, ...props }: EmptyHeaderProps): ReactElement;
declare const emptyMediaVariants: (props?: ({
    variant?: "default" | "icon" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type EmptyMediaProps = ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants> & IDensityProps;
declare function EmptyMedia({ density, className, variant, ...props }: EmptyMediaProps): ReactElement;
type EmptyTitleProps = ComponentProps<"div"> & IDensityProps;
declare function EmptyTitle({ density, className, ...props }: EmptyTitleProps): ReactElement;
type EmptyDescriptionProps = ComponentProps<"div"> & IDensityProps;
declare function EmptyDescription({ density, className, ...props }: EmptyDescriptionProps): ReactElement;
type EmptyContentProps = ComponentProps<"div"> & IDensityProps;
declare function EmptyContent({ density, className, ...props }: EmptyContentProps): ReactElement;
export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
