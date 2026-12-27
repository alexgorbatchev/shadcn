import type { Density, IDensityProps } from "../density/types.js";
import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const badgeVariants: (props?: ({
    variant?: "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | null | undefined;
    wrap?: boolean | null | undefined;
    tone?: "default" | "warning" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type BadgeState = {
    slot: "badge";
    variant: VariantProps<typeof badgeVariants>["variant"];
    wrap: boolean;
    tone?: "warning";
    density?: Density;
};
type BadgeProps = useRender.ComponentProps<"span", BadgeState> & Omit<VariantProps<typeof badgeVariants>, "wrap" | "tone"> & IDensityProps & {
    /** Allow long labels to wrap onto multiple lines within the available width. */
    wrap?: boolean;
    /** Semantic accent tone for subtle status tags such as `variant="outline"`. */
    tone?: "default" | "warning";
    /**
     * Any CSS color as the fill, for a category that owns its color, such as a transit line; it replaces the look of
     * `variant`. The text turns black or white, whichever reads better on it. A status takes a `variant` instead.
     */
    color?: string;
};
declare function Badge({ density, className, variant, wrap, tone, color, render, children, ...props }: BadgeProps): ReactElement;
export { Badge, badgeVariants };
