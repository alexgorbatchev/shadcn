import { type ReactElement, type ReactNode } from "react";
/** `done`: finished. `current`: being worked on. `attention`: needs another look. `planned`: still to come. */
type TreeDiagramState = "done" | "current" | "attention" | "planned";
interface ITreeDiagramAction {
    /** What selecting the node does, such as "Change the answer"; read after the node's name. */
    label: string;
    /** Shown at the end of the node, so it does not look like plain text. */
    icon?: ReactNode;
    onSelect: () => void;
}
interface ITreeDiagramNode {
    id: string;
    label: ReactNode;
    state: TreeDiagramState;
    /** The state in words, such as "Later". Shown under the label, except on a finished node with a detail. */
    stateLabel: string;
    /** What came of the node, such as the answer chosen. */
    detail?: ReactNode;
    /** A line under it all, such as other nodes it depends on. */
    note?: ReactNode;
    /** Makes the whole node a button. */
    action?: ITreeDiagramAction;
    children?: readonly ITreeDiagramNode[];
}
interface ITreeDiagramProps {
    /** Names the tree. */
    label: string;
    nodes: readonly ITreeDiagramNode[];
}
/**
 * How things follow from each other, with where each one stands: boxes from left to right joined by lines, or an
 * indented list where the boxes do not fit side by side. For browsing files or expanding branches use `TreeView`.
 */
declare function TreeDiagram({ label, nodes }: ITreeDiagramProps): ReactElement;
export { TreeDiagram };
export type { ITreeDiagramProps, ITreeDiagramNode, ITreeDiagramAction, TreeDiagramState };
