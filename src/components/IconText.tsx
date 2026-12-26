import type { ReactElement, ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";
import { IconSlot, type IconSlotLine } from "./IconSlot.js";

type IconTextAlign = "first-line" | "center";
type IconTextGap = "xs" | "sm" | "default" | "md" | "lg";

const GAP_CLASSES: Record<IconTextGap, string> = {
  xs: "gap-1",
  sm: "gap-1.5",
  default: "gap-control-gap",
  md: "gap-2",
  lg: "gap-3",
};

type IconTextState = {
  slot: "icon-text";
  align: IconTextAlign;
  density?: Density;
};

type IconTextProps = useRender.ComponentProps<"span", IconTextState> &
  IDensityProps & {
    /** Leading icon or visual optically aligned with the text. It is as large as the text unless it sets a size. */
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

function hasEnhancer(node: ReactNode): boolean {
  return node !== undefined && node !== null && typeof node !== "boolean";
}

interface IIconTextPartsProps {
  startEnhancer: ReactNode;
  endEnhancer: ReactNode;
  align: IconTextAlign;
  line: IconSlotLine;
  contentClassName: string;
  children: ReactNode;
}

/** The icons and the text between them, for a flex parent whose items start (`first-line`) or centre (`center`). */
function IconTextParts({
  startEnhancer,
  endEnhancer,
  align,
  line,
  contentClassName,
  children,
}: IIconTextPartsProps): ReactElement {
  const renderIcon = (icon: ReactNode): ReactNode =>
    hasEnhancer(icon) && (
      <IconSlot
        data-slot="icon-text-icon"
        line={line}
        className={cn(
          // An icon takes the size of the text, unless it brings its own; 24 is what lucide draws without a size.
          // This is stronger than a plain `[&_svg]:size-*` around it, and weaker than the rule of a control for unsized icons.
          "w-auto [&_svg]:pointer-events-none [&:is(span)_svg:where(:not([class*='size-'],[width]:not([width='24'])))]:size-[1em]",
          align === "center" && "h-auto",
        )}
      >
        {icon}
      </IconSlot>
    );
  return (
    <>
      {renderIcon(startEnhancer)}
      <span
        data-slot="icon-text-content"
        className={cn("min-w-0 flex-1", line === "cap" && "text-trim-cap", contentClassName)}
      >
        {children}
      </span>
      {renderIcon(endEnhancer)}
    </>
  );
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
  line = "cap",
  gap = "default",
  truncate = false,
  inline = true,
  density,
  className,
  render,
  children,
  ...props
}: IconTextProps): ReactElement {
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
          <IconTextParts
            startEnhancer={startEnhancer}
            endEnhancer={endEnhancer}
            align={align}
            line={line}
            contentClassName={truncate ? "truncate" : "wrap-break-word"}
          >
            {children}
          </IconTextParts>
        ),
      },
      props,
    ),
    render,
    state: { slot: "icon-text", align, density },
  });
}

export { GAP_CLASSES, hasEnhancer, IconText, IconTextParts };
export type { IconTextAlign, IconTextGap, IconTextProps };
