import type { ReactElement, ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type IconTextAlign = "first-line" | "center";
type IconTextGap = "xs" | "sm" | "default" | "md";

const GAP_CLASSES: Record<IconTextGap, string> = {
  xs: "gap-1",
  sm: "gap-1.5",
  default: "gap-control-gap",
  md: "gap-2",
};

type IconTextState = {
  slot: "icon-text";
  align: IconTextAlign;
  density?: Density;
};

type IconTextProps = useRender.ComponentProps<"span", IconTextState> &
  IDensityProps & {
    /** Leading icon or visual optically aligned with the text. */
    startEnhancer?: ReactNode;
    /** Trailing icon or visual optically aligned with the text. */
    endEnhancer?: ReactNode;
    /**
     * Vertical alignment for enhancers:
     * - `"first-line"` (default): optically centers icons on line 1's cap-to-alphabetic ink box whether the text is a
     *   single line or wraps onto multiple lines.
     * - `"center"`: centers icons vertically on the trimmed text box, suited for single-line labels and counts.
     */
    align?: IconTextAlign;
    /** Horizontal gap between enhancers and text. Defaults to `"default"` (`gap-control-gap`). */
    gap?: IconTextGap;
    /** Keep the text on one line and end overflowing text with an ellipsis; otherwise long words wrap. */
    truncate?: boolean;
    /** Render as `inline-flex` (default) instead of block `flex`. */
    inline?: boolean;
  };

function hasEnhancer(node: ReactNode): boolean {
  return node !== undefined && node !== null && typeof node !== "boolean";
}

/**
 * Aligns leading and trailing icons optically with text's cap-to-alphabetic ink box for both single-line labels and
 * multi-line wrapped paragraphs. Renders a `<span>` by default; pass `render={<div />}` or `render={<p />}` to change
 * the element.
 */
function IconText({
  startEnhancer,
  endEnhancer,
  align = "first-line",
  gap = "default",
  truncate = false,
  inline = true,
  density,
  className,
  render,
  children,
  ...props
}: IconTextProps): ReactElement {
  const iconClassName = cn(
    "inline-flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]",
    align === "first-line" && "h-[1cap]",
  );

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          inline ? "inline-flex max-w-full" : "flex w-full",
          "min-w-0",
          align === "first-line" ? "items-start" : "items-center",
          GAP_CLASSES[gap],
          className,
        ),
        children: (
          <>
            {hasEnhancer(startEnhancer) && (
              <span data-slot="icon-text-icon" className={iconClassName}>
                {startEnhancer}
              </span>
            )}
            <span
              data-slot="icon-text-content"
              className={cn("min-w-0 flex-1 text-trim-cap", truncate ? "truncate" : "wrap-break-word")}
            >
              {children}
            </span>
            {hasEnhancer(endEnhancer) && (
              <span data-slot="icon-text-icon" className={iconClassName}>
                {endEnhancer}
              </span>
            )}
          </>
        ),
      },
      props,
    ),
    render,
    state: { slot: "icon-text", align, density },
  });
}

export { IconText };
export type { IconTextAlign, IconTextGap, IconTextProps };
