import type { JSX } from "react";
export interface IReasoningStep {
    title: string;
    body: string;
}
export interface IReasoningPanelProps {
    steps: IReasoningStep[];
    visibleSteps: number;
    streaming: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    restingLabel: string;
    elapsed?: string;
}
export declare function ReasoningPanel({ steps, visibleSteps, streaming, open, onOpenChange, restingLabel, elapsed, }: IReasoningPanelProps): JSX.Element;
