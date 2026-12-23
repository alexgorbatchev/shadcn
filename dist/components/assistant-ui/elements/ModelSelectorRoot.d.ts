import { type ReactElement, type ReactNode } from "react";
import { type ModelOption } from "../utils/modelSelection.js";
export interface IModelSelectorRootProps {
    models: readonly ModelOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    effort?: string;
    defaultEffort?: string;
    onEffortChange?: (effort: string) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    children: ReactNode;
}
export declare function ModelSelectorRoot({ models, value: controlledValue, defaultValue, onValueChange, effort: controlledEffort, defaultEffort, onEffortChange, open: controlledOpen, defaultOpen, onOpenChange, children, }: IModelSelectorRootProps): ReactElement;
