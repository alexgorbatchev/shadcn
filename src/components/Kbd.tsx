import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { cn } from "../utils/cn.js";

type KbdProps = ComponentProps<"kbd"> & IDensityProps;

function Kbd({ density, className, ...props }: KbdProps): ReactElement {
  return (
    <kbd
      data-density={density}
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-tag w-fit min-w-5 items-center justify-center gap-1 rounded-sm border border-border bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none in-data-[selected=true]:border-input in-data-[selected=true]:bg-popover in-data-[selected=true]:text-foreground in-data-[size=xs]:h-[min(16px,calc(var(--ag-control-h)-8px))] in-data-[size=xs]:min-w-4 in-data-[size=xs]:px-1 in-data-[size=xs]:text-[10px] in-data-[size=xs]:leading-none in-data-[slot=tooltip-content]:bg-muted in-data-[slot=tooltip-content]:text-foreground group-[[data-variant=default]:not([data-disabled])]/button:border-primary-foreground/20 group-[[data-variant=default]:not([data-disabled])]/button:bg-primary-foreground/15 group-[[data-variant=default]:not([data-disabled])]/button:text-primary-foreground group-[[data-variant=success]:not([data-disabled])]/button:border-success-foreground/20 group-[[data-variant=success]:not([data-disabled])]/button:bg-success-foreground/15 group-[[data-variant=success]:not([data-disabled])]/button:text-success-foreground group-[[data-variant=warning]:not([data-disabled])]/button:border-warning-foreground/20 group-[[data-variant=warning]:not([data-disabled])]/button:bg-warning-foreground/15 group-[[data-variant=warning]:not([data-disabled])]/button:text-warning-foreground [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

type KbdGroupProps = ComponentProps<"kbd"> & IDensityProps;

function KbdGroup({ density, className, ...props }: KbdGroupProps): ReactElement {
  return (
    <kbd
      data-density={density}
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}

export { Kbd, KbdGroup };
