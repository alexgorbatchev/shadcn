import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const skeletonVariants: (props?: ({
    size?: "line" | "xs" | "sm" | "lg" | "md" | "xl" | "2xl" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type SkeletonProps = ComponentProps<"div"> & IDensityProps & {
    /**
     * Fills the parent's width at a standard height: `line` for a line of text, `xs` to `md` for a control or row, `lg`
     * to `2xl` for a card, chart or panel. Without it, `className` supplies both dimensions.
     */
    size?: NonNullable<VariantProps<typeof skeletonVariants>["size"]>;
};
declare function Skeleton({ density, className, size, ...props }: SkeletonProps): ReactElement;
export { Skeleton };
