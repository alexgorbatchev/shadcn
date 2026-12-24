import { AnalyticsNamedButton } from "../../analytics/AnalyticsNamedButton.js";
import type { ComponentProps, ReactElement } from "react";
import { PopoverTrigger } from "../../Popover.js";

type ContextDisplayTriggerProps = Omit<ComponentProps<"button">, "className" | "style">;

export function ContextDisplayTrigger(props: ContextDisplayTriggerProps): ReactElement {
  return (
    <PopoverTrigger
      openOnHover
      render={
        <AnalyticsNamedButton
          component="ContextDisplayTrigger"
          type="button"
          variant="ghost"
          size="sm"
          data-slot="context-display-trigger"
          className="text-muted-foreground tabular-nums"
        />
      }
      {...props}
    />
  );
}
