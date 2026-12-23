import { Switch } from "../../Switch.js";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup.js";
import { Textarea } from "../../Textarea.js";
import { Slider } from "../../Slider.js";
import type { JSX } from "react";
type SettingsPanelProps = Omit<
  ComponentProps<"div">,
  | "children"
  | "model"
  | "models"
  | "systemPrompt"
  | "temperature"
  | "toggles"
  | "onModelChange"
  | "onSystemPromptChange"
  | "onTemperatureChange"
  | "onToggle"
> & {
  model: string;
  models: readonly string[];
  systemPrompt: string;
  temperature: number;
  toggles: readonly ISettingToggle[];
  onModelChange?: (model: string) => void;
  onSystemPromptChange?: (prompt: string) => void;
  onTemperatureChange?: (temperature: number) => void;
  onToggle?: (key: string) => void;
};
import { useId, type ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { field, mono, paper } from "./constants.js";
import { clamp } from "../utils/range.js";
export interface ISettingToggle {
  key: string;
  label: string;
  detail: string;
  on: boolean;
}
export function SettingsPanel({
  model,
  models,
  systemPrompt,
  temperature,
  toggles,
  onModelChange,
  onSystemPromptChange,
  onTemperatureChange,
  onToggle,
  className,
  ...props
}: SettingsPanelProps): JSX.Element {
  const modelLabelId = useId();
  return (
    <div
      data-testid="SettingsPanel"
      data-slot="settings-panel"
      data-scroll="none"
      className={cn(cn(paper, "flex w-full max-w-sm flex-col gap-4 rounded-md p-4"), className)}
      {...props}
    >
      <div className="flex flex-col gap-1.5">
        <span id={modelLabelId} className={cn(mono, "text-muted-foreground")}>
          model
        </span>
        {onModelChange ? (
          <ToggleGroup
            required
            value={[model]}
            onValueChange={(next) => {
              const [selected] = next;
              if (selected !== undefined) onModelChange(selected);
            }}
            aria-labelledby={modelLabelId}
            variant="outline"
            layout="fill"
            spacing={0}
          >
            {models.map((option) => (
              <ToggleGroupItem key={option} value={option}>
                {option}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        ) : (
          <div role="group" aria-labelledby={modelLabelId} className={cn(field, "flex gap-0.5 rounded-sm p-0.5")}>
            {models.map((option) => (
              <span
                key={option}
                aria-current={option === model ? "true" : undefined}
                className={cn(
                  "min-w-0 flex-1 truncate rounded-sm px-control-x py-1 text-center text-sm font-medium",
                  option === model ? "bg-background text-foreground" : "text-muted-foreground",
                )}
              >
                {option}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <span className={cn(mono, "text-muted-foreground")}>system prompt</span>
        <Textarea
          value={systemPrompt}
          readOnly={!onSystemPromptChange}
          onChange={(event) => onSystemPromptChange?.(event.target.value)}
          rows={3}
          aria-label="System prompt"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="flex items-baseline justify-between">
          <span className={cn(mono, "text-muted-foreground")}>temperature</span>
          <span className={cn(mono, "text-muted-foreground tabular-nums")}>{clamp(temperature, 0, 2).toFixed(1)}</span>
        </span>
        <Slider
          min={0}
          max={2}
          step={0.1}
          value={clamp(temperature, 0, 2)}
          disabled={!onTemperatureChange}
          getAriaLabel={() => "Temperature"}
          onValueChange={(next) => onTemperatureChange?.(next)}
        />
      </div>

      <div className="flex flex-col gap-2.5">
        {toggles.map((toggle) => (
          <div key={toggle.key} className="flex items-center gap-3">
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-base">{toggle.label}</span>
              <span className="text-muted-foreground truncate text-sm">{toggle.detail}</span>
            </span>
            <Switch
              checked={toggle.on}
              disabled={!onToggle}
              aria-label={toggle.label}
              onCheckedChange={() => onToggle?.(toggle.key)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
