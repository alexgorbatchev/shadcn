import type { ReactElement, ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import type { TextAlign } from "../typography/types.js";
import { cn } from "../utils/cn.js";
import type { IconTextAlign } from "./IconText.js";

type TextSize = "xs" | "sm" | "base" | "lg";
type TextTone = "default" | "muted" | "faint" | "primary" | "success" | "warning" | "destructive";
type TextWeight = "normal" | "medium" | "semibold";
type TextLines = 2 | 3 | 4 | 5 | 6;

const SIZE_CLASSES: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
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

function hasEnhancer(node: ReactNode): boolean {
  return node !== undefined && node !== null && typeof node !== "boolean";
}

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
  };

/** Body text with semantic size, tone, and weight. Renders a paragraph; use `render={<span />}` for inline text. */
function Text({
  size = "base",
  tone = "default",
  weight = "normal",
  align = "start",
  truncate = false,
  lines,
  tabular = false,
  startEnhancer,
  endEnhancer,
  iconAlign = "first-line",
  density,
  className,
  render,
  children,
  ...props
}: TextProps): ReactElement {
  const withEnhancers = hasEnhancer(startEnhancer) || hasEnhancer(endEnhancer);
  const iconClassName = cn(
    "inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]",
    iconAlign === "first-line" && "h-[1cap]",
  );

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
          tabular && "tabular-nums",
          withEnhancers
            ? [
                "flex gap-control-gap",
                iconAlign === "first-line" ? "items-start" : "items-center",
                align === "center" && "justify-center",
                align === "end" && "justify-end",
              ]
            : [truncate ? "truncate" : "break-words", !truncate && lines !== undefined && LINES_CLASSES[lines]],
          className,
        ),
        children: withEnhancers ? (
          <>
            {hasEnhancer(startEnhancer) && (
              <span data-slot="icon-text-icon" className={iconClassName}>
                {startEnhancer}
              </span>
            )}
            <span
              data-slot="icon-text-content"
              className={cn(
                "min-w-0 flex-1 text-trim-cap",
                truncate ? "truncate" : "break-words",
                !truncate && lines !== undefined && LINES_CLASSES[lines],
              )}
            >
              {children}
            </span>
            {hasEnhancer(endEnhancer) && (
              <span data-slot="icon-text-icon" className={iconClassName}>
                {endEnhancer}
              </span>
            )}
          </>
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
