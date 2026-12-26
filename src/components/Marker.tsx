import type { ComponentProps, ReactElement } from "react";
import type { Density, IDensityProps } from "../density/types.js";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const markerVariants = cva(
  // A marker fills its container, which may clip, so its focus outline lies inside its edge. It has no padding, so the
  // outline stays one pixel wide in every mode to spare the first glyph.
  "group/marker relative flex min-h-4 w-full items-center gap-control-gap text-start text-sm text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [a]:underline [a]:underline-offset-3 [a]:hover:text-foreground [&:is(a,button)]:outline-none [&:is(a,button)]:focus-visible:outline-1 [&:is(a,button)]:focus-visible:-outline-offset-1 [&:is(a,button)]:focus-visible:outline-focus [&:is(a,button)]:focus-visible:outline-solid forced-colors:[&:is(a,button)]:focus-visible:outline-1! forced-colors:[&:is(a,button)]:focus-visible:-outline-offset-1!",
  {
    variants: {
      variant: {
        default: "",
        separator:
          "before:me-1 before:h-px before:min-w-0 before:flex-1 before:bg-border after:ms-1 after:h-px after:min-w-0 after:flex-1 after:bg-border",
        border: "border-b border-border pb-control-gap",
      },
    },
  },
);

type MarkerState = { slot: "marker"; variant: VariantProps<typeof markerVariants>["variant"]; density?: Density };
type MarkerProps = useRender.ComponentProps<"div", MarkerState> & VariantProps<typeof markerVariants> & IDensityProps;

function Marker({ density, className, variant = "default", render, ...props }: MarkerProps): ReactElement {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn(markerVariants({ variant, className })) }, props),
    render,
    state: { slot: "marker", variant, density },
  });
}

type MarkerIconProps = ComponentProps<"span"> & IDensityProps;

function MarkerIcon({ density, className, ...props }: MarkerIconProps): ReactElement {
  return (
    <span
      data-density={density}
      data-slot="marker-icon"
      aria-hidden="true"
      // As tall as the row, with the icon centred on the content's first line; in a column it is centred across.
      className={cn(
        "flex min-h-4 min-w-4 shrink-0 items-start justify-center self-stretch *:mt-[max(0px,calc((1lh-1rem)/2))] [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

type MarkerContentProps = ComponentProps<"span"> & IDensityProps;

function MarkerContent({ density, className, ...props }: MarkerContentProps): ReactElement {
  return (
    <span
      data-density={density}
      data-slot="marker-content"
      className={cn(
        // The trimmed text keeps its line box as padding, so its first line sits where the icon's does.
        "min-w-0 py-[calc((1lh-1cap)/2)] wrap-break-word text-trim-cap group-data-[variant=separator]/marker:text-center [&>a]:underline [&>a]:underline-offset-3 [&>a:hover]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Marker, MarkerIcon, MarkerContent, markerVariants };
