import type { ReactElement, ReactNode } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import type { TextAlign } from "../typography/types.js";
import type { IconSlotLine } from "./IconSlot.js";
import { type IconTextAlign, type IconTextGap } from "./IconText.js";
type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
type TextTone = "default" | "muted" | "faint" | "primary" | "success" | "warning" | "destructive";
type TextWeight = "normal" | "medium" | "semibold";
type TextLines = 2 | 3 | 4 | 5 | 6;
/** `clamp` marks text that can cut itself short (`data-clamp`), which a Kanban card checks before offering the whole text. */
type TextState = {
    slot: "text";
    density?: Density;
    clamp: boolean;
};
type TextProps = useRender.ComponentProps<"p", TextState> & IDensityProps & {
    size?: TextSize;
    tone?: TextTone;
    weight?: TextWeight;
    align?: TextAlign;
    /** Keep one line and end overflowing text with an ellipsis; otherwise long words wrap. */
    truncate?: boolean;
    /**
     * Show at most this many lines and end overflowing text with an ellipsis; the whole text stays in the document for
     * assistive technology and copying. Ignored with `truncate`.
     */
    lines?: TextLines;
    /** Keep the line breaks and spaces of text a person typed, such as a note or a description. */
    preserveBreaks?: boolean;
    /** Use equal-width digits for aligned numbers. */
    tabular?: boolean;
    /** Leading icon or visual optically aligned with the text. */
    startEnhancer?: ReactNode;
    /** Trailing icon or visual optically aligned with the text. */
    endEnhancer?: ReactNode;
    /**
     * Vertical alignment for `startEnhancer` and `endEnhancer`: `"first-line"` (default) centers icons on line 1's
     * cap-height whether the text is single-line or wrapped; `"center"` centers icons on the full trimmed text box.
     */
    iconAlign?: IconTextAlign;
    /**
     * The height of a line beside `startEnhancer` or `endEnhancer`: the capitals (`cap`, the default), or the whole line
     * (`text`), which keeps the height the text has without an icon.
     */
    iconLine?: IconSlotLine;
    /** The space between an icon and the text, as on `IconText`. */
    iconGap?: IconTextGap;
};
/** Body text with semantic size, tone, and weight. Renders a paragraph; use `render={<span />}` for inline text. */
declare function Text({ size, tone, weight, align, truncate, lines, preserveBreaks, tabular, startEnhancer, endEnhancer, iconAlign, iconLine, iconGap, density, className, render, children, ...props }: TextProps): ReactElement;
export { Text };
export type { TextLines, TextProps, TextSize, TextTone, TextWeight };
