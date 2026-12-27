import type { ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
type FadeEnter = "none" | "fade" | "drop";
type FadeState = {
    slot: "fade";
    enter: FadeEnter;
};
type FadeProps = useRender.ComponentProps<"div", FadeState> & {
    /**
     * How strongly the content shows, from 0 to 1. A change eases over half a second, so an entry can dim in steps as it
     * ages. Text loses contrast as it fades: fade only what a person no longer has to read.
     */
    opacity?: number;
    /** How the content arrives when it mounts: at once, by fading in, or by fading in while it drops from just above. */
    enter?: FadeEnter;
};
/**
 * Fades its content in, and dims it by any amount afterwards, such as the entries of a live feed. It has no look or
 * layout of its own; `render` makes it another element, such as an `<li>`.
 */
declare function Fade({ opacity, enter, className, render, ...props }: FadeProps): ReactElement;
export { Fade };
export type { FadeEnter, FadeProps };
