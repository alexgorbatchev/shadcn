import type { JSX } from "react";
import { type LucideIcon } from "lucide-react";
export interface ITimelineStep {
    id?: string;
    verb: string;
    chip: string;
    icon: LucideIcon;
}
export interface ITimelineStat {
    file: string;
    added?: number;
    removed?: number;
}
export interface IToolTimelineProps {
    steps: readonly ITimelineStep[];
    visibleSteps: number;
    streaming: boolean;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    restingLabel: string;
    activeLabel: string;
    stats: ITimelineStat[];
}
export declare function ToolTimeline({ steps, visibleSteps, streaming, open, onOpenChange, restingLabel, activeLabel, stats, }: IToolTimelineProps): JSX.Element;
