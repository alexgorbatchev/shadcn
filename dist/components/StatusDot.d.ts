import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
declare const statusDotVariants: (props?: ({
    tone?: "primary" | "muted" | null | undefined;
    placement?: "inline" | "corner" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type StatusDotProps = Omit<ComponentProps<"span">, "children"> & VariantProps<typeof statusDotVariants> & {
    /** A number beside the dot, such as the new items it rolls up; omitted for a single item. */
    count?: number;
};
/**
 * A small status dot for "new" or "waiting", with an optional count. Drawn as an SVG fill in `currentColor`, so forced
 * colors keep it visible. It is decorative and hidden from assistive technology: say what it means in nearby text or
 * the control's accessible name.
 */
declare function StatusDot({ tone, placement, count, className, ...props }: StatusDotProps): ReactElement;
export { StatusDot, statusDotVariants };
export type { StatusDotProps };
