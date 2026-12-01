import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { useCardSpotlight } from "../hooks/useCardSpotlight.js";
import { cn } from "../utils/cn.js";

const cardVariants = cva(
  "group/card flex flex-col gap-(--card-spacing) overflow-clip rounded-md bg-card py-(--card-spacing) text-sm text-card-foreground border [--card-spacing:var(--ag-panel-padding)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:var(--ag-panel-padding-sm)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-md *:[img:last-child]:rounded-b-md",
  {
    variants: {
      variant: {
        default: "border-border",
        hero: "card-spotlight",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type CardProps = ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & { size?: "default" | "sm" } & IDensityProps;

function Card({ density, className, size = "default", variant = "default", ...props }: CardProps): ReactElement {
  const spotlight = useCardSpotlight();
  return (
    <div
      data-density={density}
      data-slot="card"
      data-scroll="none"
      data-size={size}
      {...mergeProps<"div">(
        {
          className: cn(cardVariants({ variant }), className),
          ...(variant === "hero" ? spotlight : undefined),
        },
        props,
      )}
    />
  );
}

type CardHeaderProps = ComponentProps<"div"> &
  IDensityProps & {
    /**
     * Moves the action onto its own row under the title when the title would get less than 14rem beside it, instead of
     * letting a long title and a wide action overflow a narrow card. The description then follows them on a row of its
     * own.
     */
    wrap?: boolean;
  };

function CardHeader({ density, wrap = false, className, ...props }: CardHeaderProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-header"
      data-scroll="none"
      className={cn(
        "group/card-header @container/card-header items-start gap-1 rounded-t-md px-(--card-spacing) [.border-b]:pb-(--card-spacing)",
        wrap
          ? "flex flex-wrap *:data-[slot=card-action]:ml-auto *:data-[slot=card-description]:order-last *:data-[slot=card-description]:basis-full *:data-[slot=card-title]:flex-[1_1_14rem]"
          : "grid auto-rows-min has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className,
      )}
      {...props}
    />
  );
}

type CardTitleProps = ComponentProps<"div"> &
  IDensityProps & {
    /**
     * `default` titles an app's own card. `lg` is the subheading step, larger and bolder than body text and smaller than
     * a page title, for cards in rendered documents whose title heads the content under it.
     */
    size?: "default" | "lg";
  };

function CardTitle({ density, size = "default", className, ...props }: CardTitleProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-title"
      data-size={size}
      className={cn(
        size === "lg"
          ? "text-lg leading-snug font-semibold"
          : "text-base leading-snug font-medium group-data-[size=sm]/card:text-sm",
        className,
      )}
      {...props}
    />
  );
}

type CardDescriptionProps = ComponentProps<"div"> & IDensityProps;

function CardDescription({ density, className, ...props }: CardDescriptionProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

type CardActionProps = ComponentProps<"div"> & IDensityProps;

function CardAction({ density, className, ...props }: CardActionProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

type CardContentProps = ComponentProps<"div"> & IDensityProps;

function CardContent({ density, className, ...props }: CardContentProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-content"
      data-scroll="none"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  );
}

type CardFooterProps = ComponentProps<"div"> & IDensityProps;

function CardFooter({ density, className, ...props }: CardFooterProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="card-footer"
      data-scroll="none"
      className={cn("mt-auto flex items-center rounded-b-md border-t bg-muted/50 p-(--card-spacing)", className)}
      {...props}
    />
  );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
