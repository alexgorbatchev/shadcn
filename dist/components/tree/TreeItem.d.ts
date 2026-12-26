import type { IAnalyticsProps } from "../../analytics/types.js";
import { useRender } from "@base-ui/react/use-render";
import type { ItemInstance } from "@headless-tree/core";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../../density/types.js";
import { Button } from "../Button.js";
type TreeItemState = {
    slot: "tree-item";
    selected: boolean;
    expanded: boolean;
    dropTarget: boolean;
    dimmed: boolean;
    density: IDensityProps["density"];
};
type TreeItemProps<T> = useRender.ComponentProps<"div", TreeItemState> & IDensityProps & IAnalyticsProps & {
    item: ItemInstance<T>;
    startEnhancer?: ReactNode;
    /**
     * Whether the row shows its kind icon (folder or file) before the label. `false` drops it and its gap, so the label
     * starts where the icon was; a tree whose disclosure already tells folders from leaves needs no icon.
     */
    hasIcon?: boolean;
    /** Keep a file's final extension visible when its plain-text label truncates. */
    preserveFileExtension?: boolean;
    /**
     * Calls attention to the row with the `warning` tone: a 2 px warning bar on its leading edge and a warning-coloured
     * start icon, such as a lightning bolt for something live. The row takes no fill, so fills keep meaning selection, and
     * a selected row keeps the selection background with the bar. Pair it with words in `descriptionLabel`, so the meaning
     * never rests on colour.
     */
    tone?: "default" | "warning";
    /** Selected row highlight: `subtle` uses the neutral accent fill; `accent` adds a primary border for pickers. */
    selectionStyle?: "subtle" | "accent";
    endEnhancer?: ReactNode;
    expandOn?: "click" | "doubleClick" | "disclosure";
    isEditing?: boolean;
    isDropTarget?: boolean;
    /**
     * Quiets a settled row, such as completed work: its label turns the muted colour of its `description` and its icons
     * fade to 70% opacity, until hover or keyboard focus restores both. Plain text in `endEnhancer` turns muted too, never
     * fainter, while the `marker` keeps its colour, so new activity on a settled row stands out.
     */
    isDimmed?: boolean;
    /** Marks a row with activity its reader has not seen yet: the label turns bold. Pair it with a `marker`. */
    isUnread?: boolean;
    /**
     * The row's start slot, before its icon and label and outside its link: a status control (a `TreeItemAction`
     * holding a `TreeItemStatusIcon`) or a plain status icon. `null` keeps the slot empty so rows stay aligned. It
     * fades with the row.
     */
    leading?: ReactNode;
    /**
     * A visual marker at the row's end, such as a `TreeItemDot` for new activity, never faded by `isDimmed`. It is
     * hidden from assistive technology; state what it means in `descriptionLabel`.
     */
    marker?: ReactNode;
    /** The registered native link owns row focus; disclosure and actions remain siblings. */
    linkProps?: useRender.ComponentProps<"a", TreeItemState>;
    /**
     * Domain-controlled drag feedback: while `open`, a tooltip anchored to the row shows `content` and describes the
     * row. A closed hint mounts nothing, so a long tree pays for one tooltip at a time.
     */
    dropHint?: {
        content: ReactNode;
        open: boolean;
        side?: "top" | "right" | "bottom" | "left";
    };
    /**
     * Secondary text at the row's end, such as a count. It is the item's accessible description, never part of its
     * name, so names stay stable for typeahead, drag announcements and tests.
     */
    description?: ReactNode;
    /** Spoken description when the visible `description` is terse, such as "12 tracks" for "12". */
    descriptionLabel?: string;
    /**
     * Pointer shortcuts at the row's end, such as a ⋯ menu trigger, each rendered as a `TreeItemAction`. A tree is one
     * Tab stop whose items carry their own keys (arrows, Enter, Shift+F10 and the Menu key), so actions stay out of the
     * Tab order and the accessibility tree, and the tree owns only tree items.
     */
    actions?: ReactNode;
};
type TreeItemActionProps = ComponentProps<typeof Button>;
/**
 * A row's pointer shortcut for a command its item also offers through keys. It is never a Tab stop, including when a
 * menu trigger renders it, so the tree keeps one Tab stop.
 */
export declare function TreeItemAction({ variant, size, hitArea, ...props }: TreeItemActionProps): ReactElement;
/**
 * A row's hand-back state, drawn by `TreeItemStatusIcon`: two waiting states, waiting with unsent answers, failed,
 * held for an Undo window, handed back, and handed back with unsent changes.
 */
export type TreeItemStatus = "needs-answers" | "needs-review" | "unsent" | "failed" | "held" | "handed-back" | "handed-back-unsent" | "archived";
interface ITreeItemStatusIconProps {
    status: TreeItemStatus;
    className?: string;
}
/**
 * The status icon set for a row's `leading` slot. Each state has its own shape, so forced colors keep them apart; the
 * unsent states add a filled marker at the top end. It is decorative: the row's `descriptionLabel` names the state.
 */
export declare function TreeItemStatusIcon({ status, className }: ITreeItemStatusIconProps): ReactElement;
interface ITreeItemDotProps {
    /** The number shown beside the dot, such as the new pages inside a collapsed folder; omitted for a single item. */
    count?: number;
    className?: string;
}
/**
 * The new-activity dot for a `TreeItem`'s `marker`, with an optional count for a collapsed container that rolls up its
 * rows. Drawn as an SVG fill in `currentColor`, so forced colors keep it visible. It is decorative: the row's
 * `descriptionLabel` names it ("New round", "1 new page").
 */
export declare function TreeItemDot({ count, className }: ITreeItemDotProps): ReactElement;
/**
 * Registered tree row; compose menus with render, put counts in `description` and pointer shortcuts in `actions`.
 * `endEnhancer` holds controls that must stay keyboard reachable on their own.
 */
export declare function TreeItem<T>({ analytics, item, children, startEnhancer, endEnhancer, description, descriptionLabel, actions, expandOn, isEditing, isDropTarget, isDimmed, isUnread, hasIcon, preserveFileExtension, tone, selectionStyle, leading, marker, linkProps, dropHint, density, render, ref, ...props }: TreeItemProps<T>): ReactElement;
export type { TreeItemProps };
