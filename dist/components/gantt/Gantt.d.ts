import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
type GanttTask = {
    id: string;
    title: string;
    start: Date;
    end: Date;
    progress?: number;
};
type GanttProps<T extends GanttTask> = IDensityProps & {
    label: string;
    tasks: readonly T[];
    startDate: Date;
    days?: number;
    timeZone?: string;
    onTaskSelect: (task: T) => void;
    onTaskChange?: (task: T) => void;
};
/** Civil-day timeline. End dates are inclusive; shifting preserves wall-clock times across DST. */
declare function Gantt<T extends GanttTask>({ label, tasks, startDate, days, timeZone, onTaskSelect, onTaskChange, density, }: GanttProps<T>): ReactElement;
export { Gantt };
export type { GanttProps, GanttTask };
