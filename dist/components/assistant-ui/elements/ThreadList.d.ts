import type { ComponentProps, JSX } from "react";
export interface IThreadItem {
    id: string;
    title: string;
    time: string;
    unread?: boolean;
}
type ThreadListProps = Omit<ComponentProps<"div">, "children" | "threads" | "activeIndex" | "onActiveIndexChange" | "onRename" | "onDelete"> & {
    threads: readonly IThreadItem[];
    activeIndex: number;
    onActiveIndexChange?: (index: number) => void;
    onRename?: (index: number) => void;
    onDelete?: (index: number) => void;
};
/**
 * Conversations with their dates. The title comes first: in a list narrower than 24rem the date moves under it, and
 * rename and delete share one menu.
 */
export declare function ThreadList({ threads, activeIndex, onActiveIndexChange, onRename, onDelete, className, ...props }: ThreadListProps): JSX.Element;
export {};
