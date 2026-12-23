export type TokenUsage = {
    totalTokens?: number | undefined;
    inputTokens?: number | undefined;
    cachedInputTokens?: number | undefined;
    outputTokens?: number | undefined;
    reasoningTokens?: number | undefined;
};
export declare const getUsagePercent: (totalTokens: number | undefined, modelContextWindow: number) => number;
export declare const getStrokeColor: (percent: number) => string;
export declare const getPercentColor: (percent: number) => string;
export declare const getMeterTone: (percent: number) => "primary" | "warning" | "destructive";
type ContextSegment = {
    label: string;
    tokens: number;
};
export declare const getContextSegments: (usage: TokenUsage | undefined) => ContextSegment[];
export {};
