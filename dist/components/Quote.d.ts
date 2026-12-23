import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
import type { IDensityProps } from "../density/types.js";
declare const quoteVariants: (props?: ({
    size?: "compact" | "default" | null | undefined;
    clamp?: boolean | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type QuoteProps = ComponentProps<"blockquote"> & VariantProps<typeof quoteVariants> & IDensityProps;
/**
 * Text quoted from elsewhere, such as the passage a comment targets or the message a reply answers. A logical
 * start rule marks it as a quote in both reading directions; `compact` fits message footers and bubbles, and `clamp`
 * stops a long quote after two lines.
 */
declare function Quote({ size, clamp, density, className, ...props }: QuoteProps): ReactElement;
export { Quote, quoteVariants };
export type { QuoteProps };
