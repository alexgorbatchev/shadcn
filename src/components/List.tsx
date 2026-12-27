import type { ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

type ListGap = "none" | "sm" | "md";

const GAP_CLASSES: Record<ListGap, string> = {
  none: "",
  sm: "space-y-1",
  md: "space-y-2",
};

type ListState = { slot: "list"; density?: Density };
type ListProps = useRender.ComponentProps<"ul", ListState> &
  IDensityProps & {
    /** Number the items (`ol`) when their order matters; otherwise they get bullets (`ul`). */
    ordered?: boolean;
    /** The space between items. */
    gap?: ListGap;
  };

/**
 * A plain bulleted or numbered list with `<li>` children, for a few points on an app's own screen. It takes the color
 * and size of the text around it, so it also fits an alert. Rows with their own surface are an `ItemGroup`, and rendered
 * documents style their lists with `typeset`.
 */
function List({ ordered = false, gap = "sm", density, className, render, ...props }: ListProps): ReactElement {
  return useRender({
    defaultTagName: ordered ? "ol" : "ul",
    props: mergeProps<"ul">(
      { className: cn("ps-5", ordered ? "list-decimal" : "list-disc", GAP_CLASSES[gap], className) },
      props,
    ),
    render,
    state: { slot: "list", density },
  });
}

export { List };
export type { ListGap, ListProps };
