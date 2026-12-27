import type { ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "display";
type HeadingTone = "default" | "destructive";

const HEADING_TAGS = { 1: "h1", 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;
const DEFAULT_SIZES: Record<HeadingLevel, HeadingSize> = { 1: "xl", 2: "lg", 3: "base", 4: "sm", 5: "sm", 6: "sm" };
const HEADING_SIZE_CLASSES: Record<HeadingSize, string> = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  /** Display sizes for a page's own title. */
  "2xl": "text-2xl tracking-tight",
  "3xl": "text-3xl tracking-tight",
  /** The one large line of a landing page. It grows with the window, and `<em>` takes the primary color. */
  display:
    "text-[clamp(3.5rem,8.6vw,8.375rem)] leading-[0.9] tracking-tighter text-balance [&_em]:font-normal [&_em]:text-primary",
};
const TONE_CLASSES: Record<HeadingTone, string> = {
  default: "text-foreground",
  destructive: "text-destructive",
};

type HeadingState = { slot: "heading"; level: HeadingLevel; tone: HeadingTone; density?: Density };
type HeadingProps = useRender.ComponentProps<"h2", HeadingState> &
  IDensityProps & {
    /** Document outline level; it selects the `h1`–`h6` element. */
    level: HeadingLevel;
    /** Visual size, independent of the outline level. Defaults by level. */
    size?: HeadingSize;
    /**
     * Text colour. `destructive` marks a heading whose section needs attention, such as an unanswered required question
     * after a failed submit; pair it with an accessible description, because colour alone carries no meaning.
     */
    tone?: HeadingTone;
    truncate?: boolean;
  };

/** Section heading whose outline level and visual size are chosen independently. */
function Heading({
  level,
  size,
  tone = "default",
  truncate = false,
  density,
  className,
  render,
  ...props
}: HeadingProps): ReactElement {
  return useRender({
    defaultTagName: HEADING_TAGS[level],
    props: mergeProps<"h2">(
      {
        className: cn(
          "min-w-0 rounded-sm font-heading font-semibold",
          // Focus from code only tells assistive technology where the person is. A ring would make the text look operable.
          "[&[tabindex='-1']]:outline-none",
          TONE_CLASSES[tone],
          HEADING_SIZE_CLASSES[size ?? DEFAULT_SIZES[level]],
          truncate ? "truncate" : "break-words",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "heading", level, tone, density },
  });
}

export { HEADING_SIZE_CLASSES, Heading };
export type { HeadingProps, HeadingLevel, HeadingSize };
