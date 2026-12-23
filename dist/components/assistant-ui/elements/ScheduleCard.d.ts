import type { JSX } from "react";
type ScheduleCardProps = Omit<ComponentProps<"div">, "children" | "name" | "cadence" | "nextRun" | "enabled" | "history" | "onToggle"> & {
    name: string;
    cadence: string;
    nextRun: string;
    enabled: boolean;
    history: readonly IScheduleRun[];
    onToggle?: () => void;
};
import type { ComponentProps } from "react";
export interface IScheduleRun {
    id: string;
    at: string;
    ok: boolean;
}
export declare function ScheduleCard({ name, cadence, nextRun, enabled, history, onToggle, className, ...props }: ScheduleCardProps): JSX.Element;
export {};
