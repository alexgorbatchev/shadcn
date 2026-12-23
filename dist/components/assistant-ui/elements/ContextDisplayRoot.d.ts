import { type ReactElement, type ReactNode } from "react";
import { type TokenUsage } from "../utils/contextUsage.js";
export interface IPresetProps {
    modelContextWindow: number;
    side?: "top" | "bottom" | "left" | "right";
    usage?: TokenUsage | undefined;
    resetKey?: string | undefined;
}
export interface IContextDisplayRootProps {
    modelContextWindow: number;
    children: ReactNode;
    usage?: TokenUsage | undefined;
    resetKey?: string | undefined;
}
export declare function ContextDisplayRoot({ modelContextWindow, children, usage, resetKey, }: IContextDisplayRootProps): ReactElement | null;
