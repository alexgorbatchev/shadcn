import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ReactElement } from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps } from "class-variance-authority";
declare const buttonVariants: (props?: ({
    truncate?: boolean | null | undefined;
    fullWidth?: boolean | null | undefined;
    align?: "end" | "start" | "center" | null | undefined;
    variant?: "link" | "default" | "plain" | "pad" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | null | undefined;
    hitArea?: "control" | "large" | null | undefined;
    size?: "content" | "default" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type ButtonProps = IAnalyticsProps & ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & IDensityProps & {
    /** Disables activation while keeping the button focusable and explaining why on focus or hover. */
    disabledReason?: string;
    /**
     * Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
     * keeps its accessible name and keyboard focus, and reports `aria-busy`.
     */
    loading?: boolean;
    /**
     * How far around the button a press still counts. `control` (default) follows the density: the painted button, and
     * at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
     * over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
     */
    hitArea?: "control" | "large";
};
declare function Button({ analytics, density, className, variant, size: requestedSize, align, truncate, fullWidth, children, disabledReason, loading, hitArea, ...props }: ButtonProps): ReactElement;
export { Button, buttonVariants };
