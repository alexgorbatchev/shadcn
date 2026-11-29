import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn.js";

const alertVariants = cva(
  [
    "group/alert relative grid w-full grid-cols-[1fr] gap-x-2 gap-y-0.5 rounded-sm border p-panel text-start text-sm",
    // Columns: the icon, the text, the action. An action sits in the grid on the title's line, not over the padding.
    "has-[>svg]:grid-cols-[auto_1fr] has-data-[slot=alert-action]:grid-cols-[1fr_auto] has-[>svg]:has-data-[slot=alert-action]:grid-cols-[auto_1fr_auto]",
    // The icon is centred on the whole text block: the title and the description below it, however many lines each.
    "*:[svg]:col-start-1 *:[svg]:row-start-1 *:[svg]:self-center has-data-[slot=alert-title]:has-data-[slot=alert-description]:*:[svg]:row-span-2",
    "*:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        success: "bg-success text-success-foreground *:data-[slot=alert-description]:text-success-foreground",
        warning: "bg-warning text-warning-foreground *:data-[slot=alert-description]:text-warning-foreground",
        info: "bg-card text-primary *:data-[slot=alert-description]:text-primary/90",
        destructive:
          "border-destructive/50 bg-destructive-soft/50 text-destructive *:data-[slot=alert-description]:text-destructive *:[svg]:text-current",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants> & IDensityProps;

function Alert({ density, className, variant, ...props }: AlertProps): ReactElement {
  return (
    <div
      data-density={density}
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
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
