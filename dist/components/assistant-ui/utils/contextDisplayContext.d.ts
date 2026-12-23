import type { TokenUsage } from "./contextUsage.js";
export interface IContextDisplayContextValue {
    usage: TokenUsage | undefined;
    totalTokens: number;
    percent: number;
    modelContextWindow: number;
}
export declare const contextDisplayContext: import("react").Context<IContextDisplayContextValue | null>;
