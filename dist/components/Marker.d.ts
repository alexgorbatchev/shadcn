import type { ComponentProps, ReactElement } from "react";
import type { Density, IDensityProps } from "../density/types.js";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const markerVariants: (props?: ({
    variant?: "default" | "separator" | "border" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type MarkerState = {
    slot: "marker";
    variant: VariantProps<typeof markerVariants>["variant"];
    density?: Density;
};
type MarkerProps = useRender.ComponentProps<"div", MarkerState> & VariantProps<typeof markerVariants> & IDensityProps;
declare function Marker({ density, className, variant, render, ...props }: MarkerProps): ReactElement;
type MarkerIconProps = ComponentProps<"span"> & IDensityProps;
declare function MarkerIcon({ density, className, ...props }: MarkerIconProps): ReactElement;
type MarkerContentProps = ComponentProps<"span"> & IDensityProps;
declare function MarkerContent({ density, className, ...props }: MarkerContentProps): ReactElement;
export { Marker, MarkerIcon, MarkerContent, markerVariants };
