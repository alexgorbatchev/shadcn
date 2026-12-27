import type { IDensityProps } from "../density/types.js";
import { Children, isValidElement, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { cva, type VariantProps } from "class-variance-authority";
import { useCardSpotlight } from "../hooks/useCardSpotlight.js";
import { cn } from "../utils/cn.js";

const cardVariants = cva(
  [
    "group/card flex flex-col gap-(--card-spacing) overflow-clip rounded-md bg-card py-(--card-spacing) text-sm text-card-foreground border [--card-spacing:var(--ag-panel-padding)]",
    "has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 has-[>[data-slot=alert]:first-child]:pt-0 has-[>[data-slot=alert]:last-child]:pb-0",
    "data-[size=sm]:[--card-spacing:var(--ag-panel-padding-sm)] data-[size=sm]:has-data-[slot=card-footer]:pb-0",
    "*:[img:first-child]:rounded-t-md *:[img:last-child]:rounded-b-md",
    "[&>[data-slot=alert]]:rounded-none [&>[data-slot=alert]]:border-x-0 [&>[data-slot=alert]]:px-(--card-spacing)",
    "[&>[data-slot=alert]:first-child]:border-t-0 [&>[data-slot=alert]:last-child]:mt-auto [&>[data-slot=alert]:last-child]:border-b-0",
  ].join(" "),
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

/**
 * Framed container for grouped content (`CardHeader`, `CardContent`, `CardFooter`). Placing an `Alert` directly as the
 * first or last child renders it as a flush tinted header or footer strip aligned with the card's horizontal padding.
 */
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
     * Moves the action onto its own row under the title and description when they would get less than 14rem beside it,
     * instead of letting a long title and a wide action overflow a narrow card. Pass `CardAction` as a direct child.
     */
    wrap?: boolean;
  };

function isCardAction(child: ReactNode): boolean {
  return isValidElement(child) && child.type === CardAction;
}

function CardHeader({ density, wrap = false, className, children, ...props }: CardHeaderProps): ReactElement {
  const items = wrap ? Children.toArray(children) : [];
  return (
    <div
      data-density={density}
      data-slot="card-header"
      data-scroll="none"
      className={cn(
        "group/card-header @container/card-header items-start gap-1 rounded-t-md px-(--card-spacing) [.border-b]:pb-(--card-spacing)",
        wrap
          ? "flex flex-wrap gap-x-control-gap gap-y-2 *:data-[slot=card-action]:ms-auto"
          : "grid auto-rows-min has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className,
      )}
      {...props}
    >
      {wrap ? (
        <>
          <div data-slot="card-heading" className="flex min-w-0 flex-[1_1_14rem] flex-col gap-1">
            {items.filter((item) => !isCardAction(item))}
          </div>
          {items.filter(isCardAction)}
        </>
      ) : (
        children
      )}
    </div>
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
        "font-heading",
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
      className={cn(
        "mt-auto flex flex-wrap items-center gap-2 rounded-b-md border-t bg-muted/50 p-(--card-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
