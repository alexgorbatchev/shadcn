import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type StatusTrackerItem = {
    id: string;
    label: string;
    status: "success" | "warning" | "error" | "unknown";
    description?: string;
};
type StatusTrackerProps = IDensityProps & {
    label: string;
    items: readonly StatusTrackerItem[];
    onItemSelect?: (item: StatusTrackerItem) => void;
};
declare function StatusTracker({ label, items, onItemSelect, density }: StatusTrackerProps): ReactElement;
export { StatusTracker };
export type { StatusTrackerProps, StatusTrackerItem };
