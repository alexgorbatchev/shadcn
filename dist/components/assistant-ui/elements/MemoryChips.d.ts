import type { JSX } from "react";
import type { ComponentProps } from "react";
export type MemoryChange = "added" | "updated" | "existing";
export interface IMemoryChip {
    id: string;
    text: string;
    change: MemoryChange;
}
export declare function MemoryChips({ chips, onForget, ...props }: IMemoryChipsProps): JSX.Element;
interface IMemoryChipsProps extends Omit<Omit<ComponentProps<"div">, "children" | "chips" | "onForget">, "className" | "style"> {
    chips: readonly IMemoryChip[];
    onForget?: (id: string) => void;
}
export {};
