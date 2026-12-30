import type { ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { Density, IDensityProps } from "../density/types.js";
import { cn } from "../utils/cn.js";

const pageBarVariants = cva("min-w-0 shrink-0 border-border", {
  variants: {
    layout: {
      /** One line of controls and text, as tall as every other bar of the page. */
      row: "flex min-h-14 items-center gap-control-gap",
      /** Rows under each other, such as a title row over a search field. */
      stack: "flex flex-col gap-3",
      /** One child that owns its layout, such as an alert. */
      block: "block",
    },
    padding: {
      default: "px-panel py-panel-sm md:px-6",
      sm: "p-3",
      none: "",
    },
    divider: {
      top: "border-t",
      bottom: "border-b",
      none: "",
    },
    surface: {
      background: "bg-background",
      card: "bg-card",
    },
    sticky: {
      top: "sticky top-0 z-30",
      bottom: "sticky bottom-0 z-30",
      false: "",
    },
  },
});

type PageBarVariants = VariantProps<typeof pageBarVariants>;
type PageBarState = { slot: "page-bar"; layout: NonNullable<PageBarVariants["layout"]>; density?: Density };
type PageBarProps = useRender.ComponentProps<"div", PageBarState> &
  IDensityProps & {
    /** `row` (the default) is one line of controls, `stack` puts rows under each other, `block` leaves its child alone. */
    layout?: NonNullable<PageBarVariants["layout"]>;
    /** `default` lines the content up with a page column, `sm` fits a narrow pane, `none` leaves it to the content. */
    padding?: NonNullable<PageBarVariants["padding"]>;
    /** The edge that carries the rule: `bottom` (the default) for a header, `top` for a footer. */
    divider?: NonNullable<PageBarVariants["divider"]>;
    /** The surface the bar covers, so content scrolling under a sticky bar stays hidden. */
    surface?: NonNullable<PageBarVariants["surface"]>;
    /** Keeps the bar at this edge of its scrolling container. */
    sticky?: "top" | "bottom";
  };

/**
 * A bar across a page or a pane, with a rule on one edge: a header, a strip that carries a notice, or a pinned footer.
 * Use `render={<header />}` for a page's header. `PageHeader` holds a page's title, `PanelHeader` a panel's, and
 * `ActionBar` the status and actions that end a form; each can sit inside a `PageBar`.
 */
function PageBar({
  layout = "row",
  padding = "default",
  divider = "bottom",
  surface = "background",
  sticky,
  density,
  className,
  render,
  ...props
}: PageBarProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(pageBarVariants({ layout, padding, divider, surface, sticky: sticky ?? false }), className),
      },
      props,
    ),
    render,
    state: { slot: "page-bar", layout, density },
  });
}

export { PageBar, pageBarVariants };
export type { PageBarProps };
