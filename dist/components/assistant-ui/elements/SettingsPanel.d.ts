import type { JSX } from "react";
type SettingsPanelProps = Omit<ComponentProps<"div">, "children" | "model" | "models" | "systemPrompt" | "temperature" | "toggles" | "onModelChange" | "onSystemPromptChange" | "onTemperatureChange" | "onToggle"> & {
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
import type { ComponentProps } from "react";
export interface ISettingToggle {
    key: string;
    label: string;
    detail: string;
    on: boolean;
}
export declare function SettingsPanel({ model, models, systemPrompt, temperature, toggles, onModelChange, onSystemPromptChange, onTemperatureChange, onToggle, className, ...props }: SettingsPanelProps): JSX.Element;
export {};
