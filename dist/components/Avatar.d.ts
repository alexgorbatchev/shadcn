import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
type AvatarProps = AvatarPrimitive.Root.Props & {
    size?: "default" | "sm" | "lg" | "preview" | "full";
    shape?: "circle" | "square";
} & IDensityProps;
declare function Avatar({ density, className, size, shape, ...props }: AvatarProps): ReactElement;
type AvatarImageProps = AvatarPrimitive.Image.Props & IDensityProps;
declare function AvatarImage({ density, className, ...props }: AvatarImageProps): ReactElement;
type AvatarFallbackProps = AvatarPrimitive.Fallback.Props & IDensityProps;
declare function AvatarFallback({ density, className, ...props }: AvatarFallbackProps): ReactElement;
type AvatarBadgeProps = ComponentProps<"span"> & IDensityProps;
declare function AvatarBadge({ density, className, ...props }: AvatarBadgeProps): ReactElement;
type AvatarGroupProps = ComponentProps<"div"> & IDensityProps;
declare function AvatarGroup({ density, className, ...props }: AvatarGroupProps): ReactElement;
type AvatarGroupCountProps = ComponentProps<"div"> & IDensityProps;
declare function AvatarGroupCount({ density, className, ...props }: AvatarGroupCountProps): ReactElement;
export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge };
