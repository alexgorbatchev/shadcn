import type { Density, IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";
import { wrapControlText } from "../utils/wrapControlText.js";

import { Separator } from "./Separator.js";

type ItemGroupProps = ComponentProps<"div"> & IDensityProps;

function ItemGroup({ density, className, ...props }: ItemGroupProps): ReactElement {
  return (
    <div
      role="list"
      data-density={density}
      data-slot="item-group"
      className={cn(
        "group/item-group flex w-full flex-col gap-panel has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
        className,
      )}
      {...props}
    />
  );
}

function ItemSeparator({ density, className, ...props }: ComponentProps<typeof Separator>): ReactElement {
  return (
    <Separator
      data-density={density}
      data-slot="item-separator"
      orientation="horizontal"
      className={className}
      {...props}
    />
  );
}

const itemVariants = cva(
  // An item holding an ItemLink is the link's positioning frame, so the link's hit area covers the whole row, and it
  // takes a link row's hover and focus treatment from the link.
  "has-data-[slot=item-link]:relative has-[[data-slot=item-link]:hover]:bg-muted has-[[data-slot=item-link]:focus-visible]:border-focus has-[[data-slot=item-link]:focus-visible]:ring-(length:--focus-extra) has-[[data-slot=item-link]:focus-visible]:ring-focus group/item flex w-full flex-wrap items-center rounded-sm border text-sm transition-colors duration-100 outline-none focus-visible:border-focus focus-visible:ring-(length:--focus-extra) focus-visible:ring-focus [&:is(a,button)]:cursor-pointer [&:is(a,button)]:text-start [&:is(a,button)]:transition-colors [&:is(a,button)]:hover:bg-muted aria-[current=true]:border-primary aria-[current=true]:bg-muted/60 in-data-popup-open:bg-accent data-popup-open:bg-accent",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border has-data-[slot=item-link]:border-input [&:is(a,button)]:border-input",
        muted: "border-transparent bg-muted/50",
        flush:
          "rounded-none border-y-0 border-e-0 border-s-[3px] border-s-transparent aria-[current=true]:border-y-0 aria-[current=true]:border-e-0 aria-[current=true]:border-s-primary aria-[current=true]:bg-primary/10 [&:is(a,button)[aria-current=true]]:hover:bg-primary/10 has-[[data-slot=item-link]:hover]:aria-[current=true]:bg-primary/10",
      },
      size: {
        default: "gap-panel p-panel",
        sm: "gap-panel-sm p-panel-sm",
        xs: "gap-2 px-control-x py-2 in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    compoundVariants: [
      {
        variant: "flush",
        size: "xs",
        className: "ps-[9px] pe-3 py-2",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ItemProps = useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants> & IDensityProps;

function Item({
  density,
  className,
  variant = "default",
  size = "default",
  render,
  ...props
}: ItemProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(itemVariants({ variant, size, className })),
      },
      props,
    ),
    render,
    state: {
      density,
      slot: "item",
      variant,
      size,
    },
  });
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:self-start [&:last-child:not(:first-child)]:self-center [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        // Beside a title and a description the icon stays on the title's line.
        icon: "text-sm leading-snug group-has-data-[slot=item-description]/item:h-[1lh] [&_svg:not([class*='size-'])]:size-4",
        image:
          "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ItemMediaProps = ComponentProps<"div"> & VariantProps<typeof itemMediaVariants> & IDensityProps;

function ItemMedia({ density, className, variant = "default", ...props }: ItemMediaProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-media"
      data-variant={variant}
      className={cn(
        itemMediaVariants({ variant }),
        // A control in the media, such as a selection checkbox, stays above an ItemLink's hit area as its own target;
        // an icon or image stays part of the link's target.
        "group-has-data-[slot=item-link]/item:has-[a,button,input,[role=checkbox]]:relative group-has-data-[slot=item-link]/item:has-[a,button,input,[role=checkbox]]:z-10",
        className,
      )}
      {...props}
    />
  );
}

type ItemContentProps = ComponentProps<"div"> & IDensityProps;

function ItemContent({ density, className, ...props }: ItemContentProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-content"
      className={cn(
        // The content takes the free space but starts from 10rem, so on a narrow row the actions wrap below it
        // instead of squeezing it to a sliver.
        "flex min-w-0 flex-[1_1_10rem] flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className,
      )}
      {...props}
    />
  );
}

interface IItemTextProps extends IDensityProps {
  /** Keep the complete text visible, including long unbroken names. Descriptions otherwise clamp to two lines. */
  wrap?: boolean;
}

type ItemTitleProps = ComponentProps<"div"> &
  IItemTextProps & {
    /** Clip to a single line with an ellipsis only when the title overflows its available width. */
    truncate?: boolean;
  };

function ItemTitle({
  density,
  className,
  wrap = false,
  truncate = false,
  children,
  ...props
}: ItemTitleProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-title"
      data-truncated={truncate || undefined}
      className={cn(
        truncate
          ? "block min-w-0 max-w-full truncate text-start text-sm leading-snug font-medium underline-offset-4"
          : [
              !wrap && "overflow-x-clip overflow-y-visible control-text-trim",
              "flex w-fit gap-2 text-sm leading-snug font-medium underline-offset-4",
              // An icon as tall as a line of the text stays centred on the first line, however many follow.
              wrap
                ? "min-w-0 max-w-full items-start wrap-anywhere [&>[data-slot=item-media]]:h-[1lh] [&>svg]:shrink-0 icon-first-line"
                : "items-center",
            ],
        className,
      )}
      {...props}
    >
      {truncate || wrap ? children : wrapControlText(children, { onlyWithSiblingElement: true })}
    </div>
  );
}

type ItemDescriptionProps = ComponentProps<"p"> & IItemTextProps;

function ItemDescription({ density, className, wrap = false, ...props }: ItemDescriptionProps): ReactElement {
  return (
    <p
      data-density={density}
      data-slot="item-description"
      className={cn(
        wrap ? "min-w-0 max-w-full wrap-break-word" : "line-clamp-2",
        "text-start text-sm leading-normal font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

type ItemActionsProps = ComponentProps<"div"> & IDensityProps;

function ItemActions({ density, className, ...props }: ItemActionsProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-actions"
      className={cn(
        // Above an ItemLink's hit area, so the actions stay their own targets.
        "flex items-center gap-2 group-has-data-[slot=item-link]/item:relative group-has-data-[slot=item-link]/item:z-10",
        className,
      )}
      {...props}
    />
  );
}

type ItemLinkState = { slot: "item-link"; density?: Density };
type ItemLinkProps = useRender.ComponentProps<"a", ItemLinkState> & IDensityProps;

/**
 * The link an item leads to, placed in its `ItemTitle`. Its hit area stretches over the whole item, so the row is the
 * target, while `ItemActions` and a control in `ItemMedia` stay above it as their own targets. Pass a router's link through
 * `render` to navigate without a page load.
 */
function ItemLink({ density, className, render, ...props }: ItemLinkProps): ReactElement {
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn(
          "rounded-xs underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-sm after:content-[''] hover:underline focus-visible:underline",
          className,
        ),
      },
      props,
    ),
    render,
    state: { slot: "item-link", density },
  });
}

type ItemHeaderProps = ComponentProps<"div"> & IDensityProps;

function ItemHeader({ density, className, ...props }: ItemHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-header"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

type ItemFooterProps = ComponentProps<"div"> & IDensityProps;

function ItemFooter({ density, className, ...props }: ItemFooterProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="item-footer"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
  ItemLink,
};
