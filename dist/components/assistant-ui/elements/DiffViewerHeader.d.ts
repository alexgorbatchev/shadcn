import type { JSX } from "react";
import type { ComponentProps } from "react";
interface IDiffViewerHeaderProps extends ComponentProps<"div"> {
    oldName?: string | undefined;
    newName?: string | undefined;
    additions?: number | undefined;
    deletions?: number | undefined;
    showIcon?: boolean | undefined;
    showStats?: boolean | undefined;
    copyText?: string | undefined;
    copyable?: boolean | undefined;
}
export declare function DiffViewerHeader({ oldName, newName, additions, deletions, showIcon, showStats, copyText, copyable, className, ...props }: IDiffViewerHeaderProps): JSX.Element | null;
export {};
