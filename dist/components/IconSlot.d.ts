import type { ComponentProps, ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type IconSlotLine = "text" | "cap";
type IconSlotTextSize = "inherit" | "sm" | "base" | "lg";
type IconSlotProps = ComponentProps<"span"> & IDensityProps & {
    /** Text size of the first line beside the icon, when the row itself does not set it. */
    text?: IconSlotTextSize;
    /**
     * The height of the slot, which matches the box of the text beside it: a whole line (`text`, the default), or the
     * capitals of one line (`cap`) beside text with `text-trim-cap` or `control-text-trim`.
     */
    line?: IconSlotLine;
    /** As wide as the icon. By default a slot of a whole line is 16px wide, so icons of different sizes form a column. */
    fit?: boolean;
    /** Fades the icon in and out while work it stands for runs, such as saving. With reduced motion it stays dimmed. */
    pulse?: boolean;
};
/**
 * Centres an icon or state marker on the first line of the text beside it, however many lines follow. `IconText` places
 * its icons with it. Use it directly in a row or grid with more columns than an icon and a text, with `items-start`, or
 * `items-baseline` when the row mixes text sizes.
 */
declare function IconSlot({ text, line, fit, pulse, density, className, ...props }: IconSlotProps): ReactElement;
export { IconSlot };
export type { IconSlotLine, IconSlotProps, IconSlotTextSize };
