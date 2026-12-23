import type { ReactElement, ReactNode } from "react";
interface ISelectionActionProps {
    /** The block where the action should appear in keyboard navigation order. */
    anchor: Element;
    /** Append to the anchor when it is the surrounding content container. */
    isInsideAnchor?: boolean;
    /** Mark the host so applications can exclude it from text extraction. */
    attributes?: Readonly<Record<`data-${string}`, string>>;
    children: ReactNode;
}
/** Floating actions for a native text selection, kept beside the selected lines as the layout changes. */
export declare function SelectionAction({ anchor, isInsideAnchor, attributes, children, }: ISelectionActionProps): ReactElement | null;
export {};
