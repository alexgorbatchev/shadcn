import type { ComponentProps, ReactElement } from "react";
import { type VariantProps } from "class-variance-authority";
import type { IDensityProps } from "../density/types.js";
declare const codeBlockVariants: (props?: ({
    size?: "default" | "large" | null | undefined;
    maxHeight?: "sm" | "md" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type CodeBlockBaseProps = ComponentProps<"pre"> & IDensityProps & {
    size?: VariantProps<typeof codeBlockVariants>["size"];
};
type CodeBlockProps = CodeBlockBaseProps & ({
    maxHeight?: undefined;
}
/** A block that scrolls takes keyboard focus, so it needs a name. */
 | {
    maxHeight: "sm" | "md";
    "aria-label": string;
} | {
    maxHeight: "sm" | "md";
    "aria-labelledby": string;
});
/**
 * Text shown exactly as written: source, a command, an address, a prompt or error output. Line breaks and spaces stay,
 * and long lines wrap, so the block never widens its container. `maxHeight` stops at `sm` (12rem) or `md` (24rem) and
 * scrolls the rest, by keyboard too. Pair it with `CopyButton` when people take the text elsewhere.
 */
declare function CodeBlock({ size, maxHeight, density, className, ...props }: CodeBlockProps): ReactElement;
export { CodeBlock, codeBlockVariants };
export type { CodeBlockProps };
