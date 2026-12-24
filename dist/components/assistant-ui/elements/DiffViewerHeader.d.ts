import type { JSX } from "react";
import type { ComponentProps, ReactNode } from "react";
interface IDiffViewerHeaderProps extends ComponentProps<"div"> {
    oldName?: string | undefined;
    newName?: string | undefined;
    additions?: number | undefined;
    deletions?: number | undefined;
    showIcon?: boolean | undefined;
    showStats?: boolean | undefined;
    copyText?: string | undefined;
    copyable?: boolean | undefined;
    /** Shown between the counts and the copy button, such as how many hunks are kept. */
    children?: ReactNode;
}
export declare function DiffViewerHeader({ oldName, newName, additions, deletions, showIcon, showStats, copyText, copyable, className, children, ...props }: IDiffViewerHeaderProps): JSX.Element | null;
export {};
