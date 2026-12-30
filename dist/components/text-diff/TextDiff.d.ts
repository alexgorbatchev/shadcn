import type { ComponentProps, JSX } from "react";
import type { TextDiffVariant, TextDiffViewMode } from "./types.js";
export interface ITextDiffProps extends Omit<ComponentProps<"div">, "children"> {
    /** The earlier text. */
    before: string;
    /** The later text. */
    after: string;
    /** Names the earlier text, such as "Current"; defaults to "Before". */
    beforeLabel?: string | undefined;
    /** Names the later text, such as "Proposed"; defaults to "After". */
    afterLabel?: string | undefined;
    /** `auto` (default) shows the versions side by side from `splitMinWidth` of its own width and stacked below it. */
    viewMode?: TextDiffViewMode | undefined;
    /** The narrowest own width, in pixels, that shows the versions side by side in `auto` mode; defaults to 560. */
    splitMinWidth?: number | undefined;
    /**
     * Unchanged lines kept around each change; longer unchanged runs fold behind a button. Defaults to 3. `Infinity` keeps
     * every line, so nothing folds and no button shows.
     */
    contextLines?: number | undefined;
    showLineNumbers?: boolean | undefined;
    /** `default` frames the diff as a card; `ghost` drops the frame, for a diff inside a message or another card. */
    variant?: TextDiffVariant | undefined;
    /** The row that names the two versions. Hide it where the text around the diff already does. Defaults to true. */
    showLegend?: boolean | undefined;
}
/**
 * Two versions of a text as a line diff: removed lines carry "-" and added lines "+" in a sign gutter as well as colour,
 * long lines wrap, and long unchanged runs fold behind a button. In `auto` mode the versions sit side by side once the
 * diff is `splitMinWidth` wide and stack below that.
 */
export declare function TextDiff({ before, after, beforeLabel, afterLabel, viewMode, splitMinWidth, contextLines, showLineNumbers, variant, showLegend, className, ...props }: ITextDiffProps): JSX.Element;
