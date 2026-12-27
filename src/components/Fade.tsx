import type { ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "../utils/cn.js";

type FadeEnter = "none" | "fade" | "drop";

const ENTER_CLASSES: Record<FadeEnter, string> = {
  none: "",
  fade: "animate-in fade-in-0 animation-duration-300",
  // Reduced motion keeps the fade and drops the movement.
  drop: "animate-in fade-in-0 slide-in-from-top-2 animation-duration-300 motion-reduce:slide-in-from-top-0",
};

type FadeState = { slot: "fade"; enter: FadeEnter };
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
function Fade({ opacity = 1, enter = "none", className, render, ...props }: FadeProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        // The arrival animates from nothing to the element's own opacity, so both apply at once.
        className: cn("transition-opacity duration-500", ENTER_CLASSES[enter], className),
        style: { opacity },
      },
      props,
    ),
    render,
    state: { slot: "fade", enter },
  });
}

export { Fade };
export type { FadeEnter, FadeProps };
