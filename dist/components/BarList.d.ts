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
};
declare function BarList({ label, items, onItemSelect, valueFormatter, density, }: BarListProps): ReactElement;
export { BarList };
export type { BarListProps, BarListItem };
