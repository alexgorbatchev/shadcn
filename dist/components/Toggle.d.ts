import type { IAnalyticsProps } from "../analytics/types.js";
import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { type VariantProps } from "class-variance-authority";
declare const toggleVariants: (props?: ({
    variant?: "default" | "outline" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type ToggleProps = IAnalyticsProps & TogglePrimitive.Props & VariantProps<typeof toggleVariants> & IDensityProps;
declare function Toggle({ analytics, density, className, variant, size, children, ...props }: ToggleProps): ReactElement;
export { Toggle, toggleVariants };
