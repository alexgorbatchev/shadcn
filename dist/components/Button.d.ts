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
};
declare function Button({ analytics, density, className, variant, size: requestedSize, align, truncate, fullWidth, children, disabledReason, loading, ...props }: ButtonProps): ReactElement;
export { Button, buttonVariants };
