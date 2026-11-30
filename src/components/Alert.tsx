import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const alertVariants = cva(
  [
    "group/alert alert-text-icon relative grid w-full grid-cols-[1fr] gap-x-2 gap-y-0.5 rounded-sm border p-panel text-start text-sm",
    // Columns: the icon, the text, the action. An action sits in the grid on the title's line, not over the padding.
    "has-[>svg]:grid-cols-[var(--alert-icon-column,auto)_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[var(--alert-icon-column,auto)_1fr_auto]",
    // The icon is centred on the whole text block: the title and the description below it, however many lines each.
    // `alert-text-icon` leaves an action inside the description out of that block.
    "*:[svg]:col-start-1 *:[svg]:row-start-1 *:[svg]:self-center has-data-[slot=alert-title]:has-data-[slot=alert-description]:*:[svg]:row-span-2",
    "*:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      // The variant names the tone. Every variant but `default` colours the title, the description and the icon.
      variant: {
        default: "text-card-foreground [--alert-tone:var(--color-foreground)]",
        success: "text-success [--alert-tone:var(--color-success)] *:data-[slot=alert-description]:text-current",
        warning: "text-warning [--alert-tone:var(--color-warning)] *:data-[slot=alert-description]:text-current",
        info: "text-primary [--alert-tone:var(--color-primary)] *:data-[slot=alert-description]:text-current",
        destructive:
          "text-destructive [--alert-tone:var(--color-destructive)] *:data-[slot=alert-description]:text-current",
      },
      // The appearance paints the tone. `tint` lays a pale wash of the tone behind the text, for a message that stands
      // on its own. `outline` has no fill, only a border in the tone, for a message inside a surface that already has a
      // background, such as a card.
      appearance: {
        tint: "border-(--alert-tone)/40 bg-(--alert-tone)/8",
        outline: "border-(--alert-tone) bg-transparent",
      },
    },
    compoundVariants: [
      // The neutral tone keeps the ordinary border, so a default message is no louder than the surface around it.
      { variant: "default", appearance: "tint", className: "border-border bg-(--alert-tone)/4" },
      { variant: "default", appearance: "outline", className: "border-border" },
    ],
    defaultVariants: {
      variant: "default",
      appearance: "tint",
    },
  },
);

type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants> & IDensityProps;

function Alert({ density, className, variant, appearance, ...props }: AlertProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert"
      data-appearance={appearance ?? "tint"}
      role="alert"
      className={cn(alertVariants({ variant, appearance }), className)}
      {...props}
    />
  );
}

type AlertTitleProps = ComponentProps<"div"> & IDensityProps;

function AlertTitle({ density, className, ...props }: AlertTitleProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type AlertDescriptionProps = ComponentProps<"div"> & IDensityProps;

function AlertDescription({ density, className, ...props }: AlertDescriptionProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-description"
      className={cn(
        "col-span-full text-sm text-balance text-muted-foreground group-has-[>svg]/alert:col-start-2 md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className,
      )}
      {...props}
    />
  );
}

type AlertActionProps = ComponentProps<"div"> & IDensityProps;

function AlertAction({ density, className, ...props }: AlertActionProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-action"
      // One line of the title tall and centred on it, so the action's label shares the title's baseline and a taller
      // control overflows into the padding instead of pushing the description down.
      className={cn("col-end-[-1] row-start-1 flex h-[1lh] items-center justify-self-end", className)}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
