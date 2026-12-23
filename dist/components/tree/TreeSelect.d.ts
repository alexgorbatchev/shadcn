import type { ReactElement } from "react";
/** A place a `TreeSelect` offers, with the places inside it. */
export interface ITreeSelectNode {
    id: string;
    label: string;
    children?: readonly ITreeSelectNode[] | undefined;
    /** Why this place cannot be chosen, such as "Archived": it stays listed, reachable and described, but not choosable. */
    disabledReason?: string | undefined;
}
export interface ITreeSelectProps {
    nodes: readonly ITreeSelectNode[];
    /** The chosen node's id, or null while nothing is chosen. */
    value: string | null;
    /** Called with a node chosen by click, Enter or Space; nodes with a `disabledReason` are never chosen. */
    onValueChange: (id: string) => void;
    /** Names the tree, such as "Destination". */
    label: string;
    /** Names the filter field; defaults to "Filter". */
    filterLabel?: string | undefined;
    filterPlaceholder?: string | undefined;
    /** The node where the item sits now, marked with `currentLabel`. */
    currentId?: string | undefined;
    /** Defaults to "Current location". */
    currentLabel?: string | undefined;
    /** Shown when the filter matches nothing; defaults to "No matches". */
    emptyLabel?: string | undefined;
    /** Stretch the destination list to fill remaining vertical space inside a flex parent. */
    grow?: boolean | undefined;
    isDisabled?: boolean | undefined;
}
/**
 * Chooses one place in a hierarchy, such as a destination folder: a filter that matches any node's name and keeps its
 * ancestors in view, above a tree that is one Tab stop. ↓ in the filter enters the tree; arrows move and expand; Enter,
 * Space or a click chooses. The current place carries `currentLabel`, and places that cannot be chosen stay listed with
 * their reason as the row's description.
 */
export declare function TreeSelect({ nodes, value, onValueChange, label, filterLabel, filterPlaceholder, currentId, currentLabel, emptyLabel, grow, isDisabled, }: ITreeSelectProps): ReactElement;
