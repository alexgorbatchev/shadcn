import type { ComponentProps, JSX } from "react";
export interface IDiffViewerStatsProps extends Omit<ComponentProps<"span">, "children"> {
    additions: number;
    deletions: number;
}
export declare function DiffViewerStats({ additions, deletions, className, ...props }: IDiffViewerStatsProps): JSX.Element;
