import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import { type KanbanItem, type KanbanColumn } from "../Kanban.js";
import { type GanttTask } from "./Gantt.js";
type RoadmapItem = GanttTask & KanbanItem;
type RoadmapProps<T extends RoadmapItem> = IDensityProps & {
    label: string;
    items: readonly T[];
    columns: readonly KanbanColumn[];
    startDate: Date;
    days?: number;
    timeZone?: string;
    onItemsChange: (items: T[]) => void;
    onItemSelect: (item: T) => void;
};
declare function Roadmap<T extends RoadmapItem>({ label, items, columns, startDate, days, timeZone, onItemsChange, onItemSelect, density, }: RoadmapProps<T>): ReactElement;
export { Roadmap };
export type { RoadmapProps, RoadmapItem };
