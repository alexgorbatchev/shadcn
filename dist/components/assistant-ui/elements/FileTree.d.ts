import type { JSX, ComponentProps } from "react";
export interface IFileTreeNode {
    path: string;
    name: string;
    depth: number;
    kind: "folder" | "file";
    additions?: number;
    deletions?: number;
}
export declare function FileTree({ nodes, visibleCount, totalAdditions, totalDeletions, ...props }: IFileTreeProps): JSX.Element;
interface IFileTreeProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    nodes: readonly IFileTreeNode[];
    visibleCount: number;
    totalAdditions: number;
    totalDeletions: number;
}
export {};
