import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IJobStage {
    name: string;
    weight: number;
    description?: string | undefined;
}
type JobOutcomeStatus = "success" | "partial" | "failed" | "cancelled";
export declare function JobProgress({ title, stages, stageIndex, stageProgress, eta, onCancel, outcome, elapsedMs, ...props }: IJobProgressProps): JSX.Element;
interface IJobProgressProps extends Omit<Omit<ComponentProps<"div">, "children" | "title" | "stages" | "stageIndex" | "stageProgress" | "eta" | "onCancel" | "outcome" | "elapsedMs">, "className" | "style"> {
    title: string;
    stages: readonly IJobStage[];
    stageIndex: number;
    stageProgress: number;
    eta: string;
    onCancel?: (() => void) | undefined;
    outcome?: IJobOutcome;
    elapsedMs?: number | undefined;
}
interface IJobOutcome {
    status: JobOutcomeStatus;
    summary?: string;
}
export {};
