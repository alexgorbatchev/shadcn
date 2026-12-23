import type { ComponentProps, ReactElement } from "react";
import type { Density, IDensityProps } from "../density/types.js";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
type BubbleGroupProps = ComponentProps<"div"> & IDensityProps;
declare function BubbleGroup({ density, className, ...props }: BubbleGroupProps): ReactElement;
declare const bubbleVariants: (props?: ({
    maxWidth?: "default" | "full" | null | undefined;
    fullWidth?: boolean | null | undefined;
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "muted" | "tinted" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type BubbleProps = ComponentProps<"div"> & VariantProps<typeof bubbleVariants> & IDensityProps & {
    align?: "start" | "end";
};
declare function Bubble({ density, variant, maxWidth, fullWidth, align, className, ...props }: BubbleProps): ReactElement;
type BubbleContentState = {
    slot: "bubble-content";
    density?: Density;
};
type BubbleContentProps = useRender.ComponentProps<"div", BubbleContentState> & IDensityProps;
declare function BubbleContent({ density, className, render, ...props }: BubbleContentProps): ReactElement;
type BubbleReactionsProps = ComponentProps<"div"> & IDensityProps & {
    align?: "start" | "end";
    side?: "top" | "bottom";
};
declare function BubbleReactions({ density, side, align, className, ...props }: BubbleReactionsProps): ReactElement;
export { BubbleGroup, Bubble, BubbleContent, BubbleReactions };
