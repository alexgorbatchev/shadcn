import type { ReactElement, ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import type { TextAlign } from "../typography/types.js";
import { cn } from "../utils/cn.js";
import type { IconSlotLine } from "./IconSlot.js";
import { GAP_CLASSES, hasEnhancer, IconTextParts, type IconTextAlign, type IconTextGap } from "./IconText.js";

type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
type TextTone = "default" | "muted" | "faint" | "primary" | "success" | "warning" | "destructive";
type TextWeight = "normal" | "medium" | "semibold";
type TextLines = 2 | 3 | 4 | 5 | 6;

const SIZE_CLASSES: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  /** Display sizes for a figure read at a glance, such as a countdown. */
  xl: "text-xl",
  "2xl": "text-2xl tracking-tight",
  "3xl": "text-3xl tracking-tight",
};
const TONE_CLASSES: Record<TextTone, string> = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  faint: "text-faint-foreground",
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
};
const WEIGHT_CLASSES: Record<TextWeight, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
};
const ALIGN_CLASSES: Record<TextAlign, string> = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};
const LINES_CLASSES: Record<TextLines, string> = {
  2: "line-clamp-2",
  3: "line-clamp-3",
  4: "line-clamp-4",
  5: "line-clamp-5",
  6: "line-clamp-6",
};

/** `clamp` marks text that can cut itself short (`data-clamp`), which a Kanban card checks before offering the whole text. */
type TextState = { slot: "text"; density?: Density; clamp: boolean };
type TextProps = useRender.ComponentProps<"p", TextState> &
  IDensityProps & {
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
function Text({
  size = "base",
  tone = "default",
  weight = "normal",
  align = "start",
  truncate = false,
  lines,
  preserveBreaks = false,
  tabular = false,
  startEnhancer,
  endEnhancer,
  iconAlign = "first-line",
  iconLine = "cap",
  iconGap = "default",
  density,
  className,
  render,
  children,
  ...props
}: TextProps): ReactElement {
  const withEnhancers = hasEnhancer(startEnhancer) || hasEnhancer(endEnhancer);

  return useRender({
    defaultTagName: "p",
    props: mergeProps<"p">(
      {
        className: cn(
          "min-w-0",
          SIZE_CLASSES[size],
          TONE_CLASSES[tone],
          WEIGHT_CLASSES[weight],
          ALIGN_CLASSES[align],
          preserveBreaks && !truncate && "whitespace-pre-wrap",
          tabular && "tabular-nums",
          withEnhancers
            ? [
                "flex",
                GAP_CLASSES[iconGap],
                iconAlign === "first-line" ? "items-start" : "items-center",
                align === "center" && "justify-center",
                align === "end" && "justify-end",
              ]
            : [truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]],
          className,
        ),
        children: withEnhancers ? (
          <IconTextParts
            startEnhancer={startEnhancer}
            endEnhancer={endEnhancer}
            align={iconAlign}
            line={iconLine}
            contentClassName={cn(
              truncate ? "truncate" : "break-words",
              !truncate && lines !== undefined && LINES_CLASSES[lines],
            )}
          >
            {children}
          </IconTextParts>
        ) : (
          children
        ),
      },
      props,
    ),
    render,
    state: { slot: "text", density, clamp: truncate || lines !== undefined },
  });
}

export { Text };
export type { TextLines, TextProps, TextSize, TextTone, TextWeight };
