import type { ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type FocusTargetState = { slot: "focus-target"; marked: boolean; density?: Density };
type FocusTargetProps = useRender.ComponentProps<"div", FocusTargetState> &
  IDensityProps & {
    /** Draws the two-tone mark of a jump target around the content, until the app clears it. */
    marked?: boolean;
  };

/**
 * Content the app moves focus to, such as the message a link opens or the entry a "Show changes" button reveals, so
 * the next Tab and a screen reader continue from there. It is not a stop for the Tab key and draws no focus ring,
 * because nothing on it can be operated; set `marked` when people have to see where they landed.
 */
function FocusTarget({ marked = false, density, className, render, ...props }: FocusTargetProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { tabIndex: -1, className: cn("min-w-0 rounded-sm", marked ? "target-emphasis" : "outline-none", className) },
      props,
    ),
    render,
    state: { slot: "focus-target", marked, density },
  });
}

export { FocusTarget };
export type { FocusTargetProps };
