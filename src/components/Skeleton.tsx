import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const skeletonVariants = cva("animate-pulse rounded-md bg-muted motion-reduce:animate-none", {
  variants: {
    size: {
      line: "h-4 w-full",
      xs: "h-10 w-full",
      sm: "h-12 w-full",
      md: "h-16 w-full",
      lg: "h-24 w-full",
      xl: "h-32 w-full",
      "2xl": "h-64 w-full",
    },
  },
});

type SkeletonProps = ComponentProps<"div"> &
  IDensityProps & {
    /**
     * Fills the parent's width at a standard height: `line` for a line of text, `xs` to `md` for a control or row, `lg`
     * to `2xl` for a card, chart or panel. Without it, `className` supplies both dimensions.
     */
    size?: NonNullable<VariantProps<typeof skeletonVariants>["size"]>;
  };

function Skeleton({ density, className, size, ...props }: SkeletonProps): ReactElement {
  // A name is announced only on an element with a role, so a named placeholder is the region's loading status.
  const isNamed = props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined;
  return (
    <div
      data-density={density}
      data-slot="skeleton"
      role={isNamed ? "status" : undefined}
      className={cn(skeletonVariants({ size }), className)}
      {...props}
    />
  );
}

export { Skeleton };
