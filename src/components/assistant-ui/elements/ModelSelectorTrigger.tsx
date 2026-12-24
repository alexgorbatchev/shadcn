import type { ComponentProps, ReactElement } from "react";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { AnalyticsNamedButton } from "../../analytics/AnalyticsNamedButton.js";
import { PopoverTrigger } from "../../Popover.js";
import { useModelSelectorContext } from "../hooks/useModelSelectorContext.js";
import { ModelSelectorValue } from "./ModelSelectorValue.js";
// The trigger shrinks so a narrow row can cut its label; in a short column the same rule must not squash its height.
const MIN_HEIGHT = { default: "min-h-control", sm: "min-h-control-sm", lg: "min-h-control-lg" } as const;
export interface IModelSelectorTriggerProps extends Omit<ComponentProps<"button">, "className" | "style"> {
  variant?: "outline" | "ghost" | "muted";
  size?: "default" | "sm" | "lg";
}
export function ModelSelectorTrigger({
  variant = "outline",
  size = "default",
  children,
  onKeyDown,
  ...props
}: IModelSelectorTriggerProps): ReactElement {
  const { setOpen } = useModelSelectorContext();
  return (
    <PopoverTrigger
      render={
        <AnalyticsNamedButton
          component="ModelSelectorTrigger"
          variant={variant === "muted" ? "secondary" : variant}
          size={size}
          role="combobox"
          aria-haspopup="listbox"
          data-slot="model-selector-trigger"
          className={cn("max-w-full min-w-0 shrink", MIN_HEIGHT[size])}
        />
      }
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          setOpen(true);
        }
      }}
      {...props}
    >
      {children ?? <ModelSelectorValue />}
      <ChevronDownIcon aria-hidden="true" data-icon="inline-end" className="text-muted-foreground" />
    </PopoverTrigger>
  );
}
