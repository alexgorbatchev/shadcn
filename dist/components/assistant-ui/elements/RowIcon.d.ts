import type { ComponentProps, JSX } from "react";
type RowIconProps = ComponentProps<"span"> & {
    /** Text size of the first line beside the icon, when the row itself does not set it. */
    text?: "inherit" | "sm" | "base" | "lg";
};
/**
 * Centres an icon or state marker on the first line of the text beside it, however many lines follow. Place it in a row
 * with `items-start`, or `items-baseline` when the row mixes text sizes.
 */
export declare function RowIcon({ text, className, children, ...props }: RowIconProps): JSX.Element;
export {};
