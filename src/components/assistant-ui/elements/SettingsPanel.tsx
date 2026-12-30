import { Switch } from "../../Switch.js";
import { ToggleGroup, ToggleGroupItem } from "../../ToggleGroup.js";
import { Textarea } from "../../Textarea.js";
import { Slider } from "../../Slider.js";
import { Label } from "../../Label.js";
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
import { card, mono } from "./constants.js";
import { ReadOnlySegments } from "./ReadOnlySegments.js";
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
  const systemPromptId = useId();
  return (
    <div
      data-testid="SettingsPanel"
      data-slot="settings-panel"
      data-scroll="none"
      className={cn(card, "max-w-sm gap-panel", className)}
      {...props}
    >
      <div className="flex flex-col gap-1.5">
        <span id={modelLabelId} className="text-sm text-muted-foreground">
          Model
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
          <ReadOnlySegments
            aria-labelledby={modelLabelId}
            segments={models.map((option) => ({ value: option, label: option }))}
            value={model}
          />
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
          <Label htmlFor={systemPromptId} className="text-sm text-muted-foreground">
            System prompt
          </Label>
          {!onSystemPromptChange && <span className="text-sm text-muted-foreground">Read only</span>}
        </div>
        <Textarea
          id={systemPromptId}
          className="[&[readonly]:not(:disabled)]:not-focus-visible:not-aria-invalid:border-input"
          value={systemPrompt}
          readOnly={!onSystemPromptChange}
          onChange={(event) => onSystemPromptChange?.(event.target.value)}
          rows={3}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="flex items-baseline justify-between">
          <span className="text-sm text-muted-foreground">Temperature</span>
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
