import type { JSX } from "react";
type ThreadListProps = Omit<ComponentProps<"div">, "children" | "threads" | "activeIndex" | "onActiveIndexChange" | "onRename" | "onDelete"> & {
    threads: readonly IThreadItem[];
    activeIndex: number;
    onActiveIndexChange?: (index: number) => void;
    onRename?: (index: number) => void;
    onDelete?: (index: number) => void;
};
import type { ComponentProps } from "react";
export interface IThreadItem {
    id: string;
    title: string;
    time: string;
    unread?: boolean;
}
export declare function ThreadList({ threads, activeIndex, onActiveIndexChange, onRename, onDelete, className, ...props }: ThreadListProps): JSX.Element;
export {};
