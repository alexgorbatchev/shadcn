import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
type BarListItem = {
    id: string;
    label: string;
    value: number;
};
type BarListProps = IDensityProps & {
    label: string;
    items: readonly BarListItem[];
    onItemSelect?: (item: BarListItem) => void;
    valueFormatter?: (value: number) => string;
    /** What a full bar stands for, such as the total when the values read as shares. The largest value by default. */
    max?: number;
};
declare function BarList({ label, items, onItemSelect, valueFormatter, max: fullValue, density, }: BarListProps): ReactElement;
export { BarList };
export type { BarListProps, BarListItem };
