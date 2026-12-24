import type { ComponentProps, MouseEvent, ReactElement, ReactNode } from "react";
import { useAnalyticsCallback } from "../../../hooks/useAnalyticsCallback.js";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup.js";
import { useModelSelectorEfforts } from "../hooks/useModelSelectorEfforts.js";
export interface IModelSelectorEffortProps extends Omit<ComponentProps<"div">, "className" | "style"> {
  label?: ReactNode;
}
export function ModelSelectorEffort({
  label = "Thinking",
  onKeyDown,
  ...props
}: IModelSelectorEffortProps): ReactElement | null {
  const { efforts, effort, setEffort } = useModelSelectorEfforts();
  // Each choice reports this component's name; the group itself stays silent.
  const trackActivation = useAnalyticsCallback<[MouseEvent]>(
    "ModelSelectorEffort",
    undefined,
    { name: "ui.activate" },
    undefined,
  );
  if (!efforts?.length) return null;
  return (
    <div
      {...props}
      data-testid="ModelSelectorEffort"
      data-slot="model-selector-effort"
      className="flex flex-wrap items-center justify-between gap-2 border-t border-border p-2"
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        // The command panel around this row reads these keys as list navigation and selection.
        if (event.key === "Home" || event.key === "End" || event.key === "Enter") event.stopPropagation();
        if (event.key === "ArrowUp" || event.key === "ArrowDown")
          event.currentTarget.closest("[cmdk-root]")?.querySelector<HTMLInputElement>("[cmdk-input]")?.focus();
      }}
    >
      <span className="text-sm text-muted-foreground">{label}</span>
      <ToggleGroup
        analytics={false}
        value={effort === undefined ? [] : [effort]}
        onValueChange={([next]) => {
          if (next !== undefined) setEffort(next);
        }}
        aria-label={typeof label === "string" ? label : "Reasoning effort"}
        variant="outline"
        size="sm"
        spacing={0}
      >
        {efforts.map((option) => (
          <ToggleGroupItem key={option.id} value={option.id} onClick={trackActivation}>
            {option.name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
