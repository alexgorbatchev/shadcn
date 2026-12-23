import type { JSX } from "react";
import { type ComponentProps } from "react";
export interface ISearchableThread {
    id: string;
    title: string;
    group: string;
    preview: string;
    pinned?: boolean;
}
type ThreadSearchInteractionProps = {
    onActiveChange: (id: string) => void;
    onSelect: (id: string) => void;
} | {
    onActiveChange?: (id: string) => void;
    onSelect?: undefined;
};
type ThreadSearchProps = Omit<ComponentProps<"div">, "children" | "threads" | "query" | "activeId" | "onQueryChange" | "onActiveChange" | "onSelect"> & {
    threads: readonly ISearchableThread[];
    query: string;
    activeId: string;
    /**
     * Called with a thread and the pinned state it should take. Adds a pin button beside every result; without it a pinned
     * result only carries a marker.
     */
    onPinnedChange?: (id: string, pinned: boolean) => void;
    onQueryChange?: (query: string) => void;
    variant?: "default" | "scrollable";
} & ThreadSearchInteractionProps;
export declare function ThreadSearch({ threads, query, activeId, onQueryChange, onPinnedChange, onActiveChange, onSelect, variant, className, ...props }: ThreadSearchProps): JSX.Element;
export {};
