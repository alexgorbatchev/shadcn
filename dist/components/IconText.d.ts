import type { ReactElement, ReactNode } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { type IconSlotLine } from "./IconSlot.js";
type IconTextAlign = "first-line" | "center";
type IconTextGap = "xs" | "sm" | "default" | "md" | "lg";
declare const GAP_CLASSES: Record<IconTextGap, string>;
type IconTextState = {
    slot: "icon-text";
    align: IconTextAlign;
    density?: Density;
};
type IconTextProps = useRender.ComponentProps<"span", IconTextState> & IDensityProps & {
    /** Leading icon or visual optically aligned with the text. It is as large as the text unless it sets a size. */
    startEnhancer?: ReactNode;
    /** Trailing icon or visual optically aligned with the text. */
    endEnhancer?: ReactNode;
    /**
     * Vertical alignment for enhancers:
     * - `"first-line"` (default): centers icons on the first line's capitals. With `line="text"`, plain English labels
     *   made of lowercase letters without ascenders or dots use x-height instead.
     * - `"center"`: centers icons vertically on the text block, suited for single-line labels and counts.
     */
    align?: IconTextAlign;
    /**
     * The height of a line: the capitals of the text (`cap`, the default), which suits a control with its own padding, or
     * the whole line (`text`), which keeps the ordinary spacing to the text above and below.
     */
    line?: IconSlotLine;
    /** Horizontal gap between enhancers and text. Defaults to `"default"` (`gap-control-gap`). */
    gap?: IconTextGap;
    /** Keep the text on one line and end overflowing text with an ellipsis; otherwise long words wrap. */
    truncate?: boolean;
    /** Render as `inline-flex` (default) instead of block `flex`. */
    inline?: boolean;
};
declare function hasEnhancer(node: ReactNode): boolean;
interface IIconTextPartsProps {
    startEnhancer: ReactNode;
    endEnhancer: ReactNode;
    align: IconTextAlign;
    line: IconSlotLine;
    contentClassName: string;
    children: ReactNode;
}
/** The icons and the text between them, for a flex parent whose items start (`first-line`) or centre (`center`). */
declare function IconTextParts({ startEnhancer, endEnhancer, align, line, contentClassName, children, }: IIconTextPartsProps): ReactElement;
/**
 * Optically aligns leading and trailing icons with the first line of text, including when it wraps. Renders a
 * `<span>` by default; pass `render={<div />}` or `render={<p />}` to change the element.
 */
declare function IconText({ startEnhancer, endEnhancer, align, line, gap, truncate, inline, density, className, render, children, ...props }: IconTextProps): ReactElement;
export { GAP_CLASSES, hasEnhancer, IconText, IconTextParts };
export type { IconTextAlign, IconTextGap, IconTextProps };
