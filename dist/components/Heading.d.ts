import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingSize = "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "display";
type HeadingTone = "default" | "destructive";
declare const HEADING_SIZE_CLASSES: Record<HeadingSize, string>;
type HeadingState = {
    slot: "heading";
    level: HeadingLevel;
    tone: HeadingTone;
    density?: Density;
};
type HeadingProps = useRender.ComponentProps<"h2", HeadingState> & IDensityProps & {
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
declare function Heading({ level, size, tone, truncate, density, className, render, ...props }: HeadingProps): ReactElement;
export { HEADING_SIZE_CLASSES, Heading };
export type { HeadingProps, HeadingLevel, HeadingSize };
