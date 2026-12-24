import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const alertVariants = cva(
  [
    "group/alert relative grid w-full grid-cols-[1fr] gap-x-2 gap-y-0.5 rounded-sm border p-panel text-start text-sm",
    // Columns: the icon, the text, the action. An action sits in the grid on the title's line, not over the padding.
    "has-[>svg]:grid-cols-[auto_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto]",
    // The icon is centred on the first line of the text: the title, or the description without one. It may be taller
    // than that line, so it also spans the description's row and never pushes the description down.
    "*:[svg]:relative *:[svg]:top-[0.5lh] *:[svg]:col-start-1 *:[svg]:row-start-1 *:[svg]:-translate-y-1/2 *:[svg]:self-start not-has-[>[data-slot=alert-actions]]:has-data-[slot=alert-title]:has-data-[slot=alert-description]:*:[svg]:row-span-2",
    // The description stops where the action's column starts: a button is taller than the title's line, so it would
    // cover the end of a description that ran under it.
    "has-[>[data-slot=alert-action]]:*:data-[slot=alert-description]:col-end-[-2]",
    // With an AlertActions row the icon spans only the rows of this alert's own title and description, so neither the
    // row below nor an alert nested in the description moves it.
    "has-[>[data-slot=alert-actions]]:has-[>[data-slot=alert-title]]:has-[>[data-slot=alert-description]]:*:[svg]:row-[1/3]",
    // An alert without an icon keeps its text in the first column even inside an alert that has one.
    "has-[>[data-slot=alert-actions]]:not-has-[>svg]:*:data-[slot=alert-title]:col-start-1 has-[>[data-slot=alert-actions]]:not-has-[>svg]:*:data-[slot=alert-description]:col-start-1",
    "*:data-[slot=alert-actions]:col-span-full has-[>svg]:*:data-[slot=alert-actions]:col-start-2",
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
      // on its own. The wash is mixed into the card colour, not see-through, so the text keeps one contrast on any surface. `outline` has no fill, only a border in the tone, for a message inside a surface that already has a
      // background, such as a card.
      appearance: {
        tint: "border-(--alert-tone)/40 bg-[color-mix(in_srgb,var(--alert-tone)_8%,var(--card))]",
        outline: "border-(--alert-tone) bg-transparent",
      },
    },
    compoundVariants: [
      // The neutral tone keeps the ordinary border, so a default message is no louder than the surface around it.
      {
        variant: "default",
        appearance: "tint",
        className: "border-border bg-[color-mix(in_srgb,var(--alert-tone)_4%,var(--card))]",
      },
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
        "col-span-full text-sm text-pretty text-muted-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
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

type AlertActionsProps = ComponentProps<"div"> & IDensityProps;

/**
 * Actions in a row of their own below the alert's title and description. Place it after them. Use it, rather than the
 * description, for buttons that follow the message. Without content it takes up no space.
 */
function AlertActions({ density, className, ...props }: AlertActionsProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert-actions"
      className={cn("mt-control-gap flex min-w-0 flex-wrap items-center gap-control-gap empty:hidden", className)}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction, AlertActions };
