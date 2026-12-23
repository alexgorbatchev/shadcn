import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface ICheckpoint {
    id: string;
    label: string;
    at: string;
    files: number;
}
export declare function CheckpointHistory({ checkpoints, currentId, onRestore, ...props }: ICheckpointHistoryProps): JSX.Element;
interface ICheckpointHistoryProps extends Omit<Omit<ComponentProps<"div">, "children" | "checkpoints" | "currentId" | "onRestore">, "className" | "style"> {
    checkpoints: readonly ICheckpoint[];
    currentId: string;
    onRestore?: (id: string) => void;
}
export {};
