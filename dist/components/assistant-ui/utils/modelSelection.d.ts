import { type ReactNode } from "react";
import type { INamedOption } from "../../../options/types.js";
export type ModelSelectorEffortOption = INamedOption;
export declare const DEFAULT_EFFORT_OPTIONS: readonly ModelSelectorEffortOption[];
export type ModelOption = INamedOption & {
    description?: string;
    icon?: ReactNode;
    disabled?: boolean;
    /** Extra terms matched by ModelSelector.Search, in addition to id and name. */
    keywords?: readonly string[];
    /**
     * Reasoning effort levels the model supports. Pass `true` for the default
     * low/medium/high levels, or a custom list. Omit for models without
     * configurable reasoning.
     */
    efforts?: boolean | readonly ModelSelectorEffortOption[];
};
export declare function getModelEfforts(model: ModelOption | undefined): readonly ModelSelectorEffortOption[] | undefined;
export declare function resolveEffort(efforts: readonly ModelSelectorEffortOption[] | undefined, effort: string | undefined): string | undefined;
export type ModelSelectorContextValue = {
    models: readonly ModelOption[];
    value: string | undefined;
    setValue: (value: string) => void;
    /** The model matching `value`, derived once for all sub-components. */
    selectedModel: ModelOption | undefined;
    /** The selected model's effort levels, undefined when not configurable. */
    efforts: readonly ModelSelectorEffortOption[] | undefined;
    /** Effort resolved against the selected model's supported levels. */
    effort: string | undefined;
    setEffort: (effort: string) => void;
    open: boolean;
    setOpen: (open: boolean) => void;
};
export declare const ModelSelectorContext: import("react").Context<ModelSelectorContextValue | null>;
