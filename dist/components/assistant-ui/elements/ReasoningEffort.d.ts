import type { JSX } from "react";
type ReasoningEffortProps = Omit<ComponentProps<"div">, "children" | "levels" | "selectedKey" | "spent" | "onSelect"> & {
    levels: readonly IEffortLevel[];
    selectedKey: string;
    spent: number;
    onSelect?: (key: string) => void;
};
import type { ComponentProps } from "react";
export interface IEffortLevel {
    key: string;
    label: string;
    budget: number;
}
export declare function ReasoningEffort({ levels, selectedKey, spent, onSelect, className, ...props }: ReasoningEffortProps): JSX.Element;
export {};
